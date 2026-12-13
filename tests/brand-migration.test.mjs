import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeBrand} from '../public/brand-migration.mjs';
import {headerBrand} from '../public/header-brand.mjs';
test('renames saved copy, FAQ and translation overrides, preserving identity and independent drafts',()=>{
 const input={settings:{brand:'Maison de Marc',pageCopy:{logoFirstLine:'MAISON',logoSecondLine:'DE MARC',logoDescriptor:'WATCHES',navAbout:'About MdM'},faqItems:[{id:'about-maison',question:'Was ist Maison de Marc?'}],translationOverrides:[{source:'Mehr über MdM',text:'More about MdM'}]},watches:[{id:'MdM',slug:'MdM',title:'Maison de Marc Auswahl',image:{url:'/media/Maison de Marc.jpg'}}]};
 const result=normalizeBrand(input);
 assert.equal(result.settings.brand,'Watches by Marc');assert.equal(result.settings.pageCopy.logoSecondLine,'BY MARC');assert.equal(result.settings.pageCopy.logoDescriptor,'');assert.equal(result.settings.faqItems[0].question,'Was ist Watches by Marc?');assert.equal(result.settings.translationOverrides[0].text,'More about Watches by Marc');assert.equal(result.watches[0].id,'MdM');assert.equal(result.watches[0].image.url,'/media/Maison de Marc.jpg');assert.equal(input.settings.brand,'Maison de Marc');assert.deepEqual(normalizeBrand(result),result);
});
test('default header uses the new wordmark',()=>{const html=headerBrand();assert.match(html,/WATCHES/);assert.match(html,/BY MARC/);assert.doesNotMatch(html,/MAISON|DE MARC/);});
