import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here=dirname(fileURLToPath(import.meta.url));
const extra=readFileSync(join(here,'questions-extra.js'),'utf8');
const focused=readFileSync(join(here,'questions-focused.js'),'utf8');
const fresh=readFileSync(join(here,'questions-new-50.js'),'utf8');
const app=readFileSync(join(here,'app.js'),'utf8');
const dataCode=app.slice(0,app.indexOf('const $='));
const context={};
vm.runInNewContext(extra+'\n'+focused+'\n'+fresh+'\n'+dataCode+'\nglobalThis.data={questions,allRawQuestions,topics,sources};',context);
const {questions,allRawQuestions,topics,sources}=context.data;

assert.equal(questions.length,180);
assert.equal(new Set(questions.map(q=>q.prompt)).size,180,'question prompts must be unique');
for(const topic of topics)assert.equal(questions.filter(q=>q.topic===topic.id).length,36,topic.id);
assert.equal(questions.filter(q=>q.id>40&&q.id<=100).length,60);
assert.equal(questions.filter(q=>q.id>100&&q.id<=120&&q.src==='focus').length,20);
assert.equal(questions.filter(q=>q.id>120&&q.id<=130&&q.src==='examSummary').length,10);
assert.equal(questions.filter(q=>q.id>130).length,50);
for(const topic of topics)assert.equal(questions.filter(q=>q.id>130&&q.topic===topic.id).length,10,`new questions: ${topic.id}`);
for(let i=0;i<questions.length;i++){
  const q=questions[i];
  assert.equal(q.options.length,4,`question ${q.id}`);
  assert.equal(new Set(q.options).size,4,`duplicate options in question ${q.id}`);
  assert.equal(q.options[q.answer],allRawQuestions[i][2][0],`wrong answer key in question ${q.id}`);
  assert.ok(sources[q.src],`missing source in question ${q.id}`);
  assert.ok(q.prompt&&q.why&&q.slides,`missing content in question ${q.id}`);
}
const positions=[0,1,2,3].map(i=>questions.filter(q=>q.answer===i).length);
assert.deepEqual(positions,[45,45,45,45]);
const styles={statements:questions.filter(q=>/שתי טענות|אילו שני משפטים/.test(q.prompt)).length,completion:questions.filter(q=>q.prompt.startsWith('השלימו')).length,negative:questions.filter(q=>/אינו|אינה|לא מבטיח/.test(q.prompt)).length};
assert.ok(styles.statements>=8&&styles.completion>=7&&styles.negative>=7,JSON.stringify(styles));
const correctLongest=allRawQuestions.filter(q=>q[2][0].length===Math.max(...q[2].map(o=>o.length))).length;
assert.ok(correctLongest>=15&&correctLongest<=70,`answer length cue: ${correctLongest}/180`);
const newCorrectLongest=allRawQuestions.slice(130).filter(q=>q[2][0].length===Math.max(...q[2].map(o=>o.length))).length;
assert.ok(newCorrectLongest<=25,`new answer length cue: ${newCorrectLongest}/50`);
console.log(JSON.stringify({questions:questions.length,perTopic:36,newPerTopic:10,answerPositions:positions,styles,correctLongest,newCorrectLongest}));
