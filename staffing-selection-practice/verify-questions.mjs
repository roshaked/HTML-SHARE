import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here=dirname(fileURLToPath(import.meta.url));
const extra=readFileSync(join(here,'questions-extra.js'),'utf8');
const app=readFileSync(join(here,'app.js'),'utf8');
const dataCode=app.slice(0,app.indexOf('const $='));
const context={};
vm.runInNewContext(extra+'\n'+dataCode+'\nglobalThis.data={questions,allRawQuestions,topics,sources};',context);
const {questions,allRawQuestions,topics,sources}=context.data;

assert.equal(questions.length,100);
assert.equal(new Set(questions.map(q=>q.prompt)).size,100,'question prompts must be unique');
for(const topic of topics)assert.equal(questions.filter(q=>q.topic===topic.id).length,20,topic.id);
for(let i=0;i<questions.length;i++){
  const q=questions[i];
  assert.equal(q.options.length,4,`question ${q.id}`);
  assert.equal(new Set(q.options).size,4,`duplicate options in question ${q.id}`);
  assert.equal(q.options[q.answer],allRawQuestions[i][2][0],`wrong answer key in question ${q.id}`);
  assert.ok(sources[q.src],`missing source in question ${q.id}`);
  assert.ok(q.prompt&&q.why&&q.slides,`missing content in question ${q.id}`);
}
const positions=[0,1,2,3].map(i=>questions.filter(q=>q.answer===i).length);
assert.deepEqual(positions,[25,25,25,25]);
const styles={statements:questions.filter(q=>/שתי טענות|אילו שני משפטים/.test(q.prompt)).length,completion:questions.filter(q=>q.prompt.startsWith('השלימו')).length,negative:questions.filter(q=>/אינו|אינה|לא מבטיח/.test(q.prompt)).length};
assert.ok(styles.statements>=8&&styles.completion>=7&&styles.negative>=7,JSON.stringify(styles));
const correctLongest=allRawQuestions.filter(q=>q[2][0].length===Math.max(...q[2].map(o=>o.length))).length;
assert.ok(correctLongest>=10&&correctLongest<=30,`answer length cue: ${correctLongest}/100`);
console.log(JSON.stringify({questions:questions.length,perTopic:20,answerPositions:positions,styles,correctLongest}));
