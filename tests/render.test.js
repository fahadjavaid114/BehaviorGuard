import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer} from 'vite';

test('the React entry renders an explicit synthetic scenario workflow',async()=>{
  const vite=await createServer({server:{middlewareMode:true,watch:null},appType:'custom'});
  try {
    const {default:App}=await vite.ssrLoadModule('/src/App.jsx');
    const html=renderToStaticMarkup(React.createElement(App));
    for(const text of ['BehaviorGuard','Invented aggregates','Similar profile','Moderate variance','Large deviation','Reset demonstration','Compare simulated profiles','No comparisons yet.']){
      assert.ok(html.includes(text),text);
    }
    assert.doesNotMatch(html,/<input[^>]*type="password"/);
  } finally {
    await vite.close();
  }
});
