const assert=require('node:assert/strict');const {classify,parseCSV,score,aggregate,roadmap}=require('../engine.js');
assert.deepEqual(parseCSV('feedback,segment\n"Slow, broken search",Enterprise'),[{feedback:'Slow, broken search',segment:'Enterprise'}]);
assert.throws(()=>parseCSV('wrong\nvalue'));
assert.throws(()=>parseCSV('feedback\n"unfinished'));
assert.equal(classify({feedback:'Login fails'}).topic,'Authentication');
assert.equal(classify({feedback:'Love search'}).sentiment,'Positive');
assert.equal(score({reach:10,impact:2,confidence:.8,effort:2}),8);
const a=aggregate([{topic:'Search',sentiment:'Negative'},{topic:'Search',sentiment:'Positive'}]);assert.equal(a[0].n,2);assert.equal(a[0].negative,1);
assert.equal(roadmap(a)[0].horizon,'Now');assert.deepEqual(aggregate([]),[]);console.log('9 assertions passed');