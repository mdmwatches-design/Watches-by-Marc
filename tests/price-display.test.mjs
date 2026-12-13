import test from 'node:test';
import assert from 'node:assert/strict';
import {formatPrice} from '../public/watch-entry-helpers.mjs';
test('prices without currency and legacy euro values share German formatting',()=>{
 for(const price of ['3000','3.000','3000 €','3.000 €','3000 EUR'])assert.equal(formatPrice({price}),'3.000\u00a0€');
 for(const price of ['1999.93','1999,93','1.999,93 €'])assert.equal(formatPrice({price}),'1.999,93\u00a0€');
 assert.equal(formatPrice({price:'0'}),'0\u00a0€');
});
test('structured amounts, inquiries and missing values are preserved safely',()=>{
 assert.equal(formatPrice({priceAmount:3000,price:'old'}),'3.000\u00a0€');
 assert.equal(formatPrice({price:''}),'Preis auf Anfrage');assert.equal(formatPrice({price:'Preis auf Anfrage'}),'Preis auf Anfrage');
 assert.equal(formatPrice({price:'Nach Vereinbarung'}),'Nach Vereinbarung');assert.equal(formatPrice({priceAmount:NaN,price:'3000'}),'3.000\u00a0€');
 const entry={price:'3000'};formatPrice(entry);assert.equal(entry.price,'3000');
});
