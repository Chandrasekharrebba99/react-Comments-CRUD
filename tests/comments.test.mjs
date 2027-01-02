import test from 'node:test'
import assert from 'node:assert/strict'
import {readComments, saveComments, editComment, selectComments} from '../src/utils/comments.mjs'
test('edits only the selected comment and rejects blank edits', () => {
  const items = [{id:'a', comment:'old'}, {id:'b', comment:'other'}]
  assert.deepEqual(editComment(items, 'a', ' new '), [{id:'a', comment:'new'}, items[1]])
  assert.equal(editComment(items, 'a', '  '), items)
})
test('persists comments and tolerates corrupt storage', () => {
  let data
  const storage = {getItem: () => data, setItem: (key, value) => { data = value }}
  const items = [{id:'a', name:'Sam', comment:'Hello', createdAt:'2026-01-01T00:00:00Z'}]
  assert.equal(saveComments(storage, items), true)
  assert.deepEqual(readComments(storage), items)
  assert.deepEqual(readComments({getItem: () => '{'}), [])
})

test('filters and reverses comments without changing stored order', () => {
  const items = [{name:'Sam', comment:'Hello', islike:true}, {name:'Jo', comment:'World', islike:false}]
  assert.deepEqual(selectComments(items, ' HEL ', true), [items[0]])
  assert.deepEqual(selectComments(items, '', false, 'newest'), [items[1], items[0]])
  assert.equal(items[0].name, 'Sam')
})
