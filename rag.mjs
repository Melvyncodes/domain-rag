import { args, modelName, localChat } from './local.mjs';
import { answer } from './model.mjs';

try {
  const { values, positionals } = args({ model: {type:'string'} });
  if (positionals.length!==1 || positionals[0].trim().length<3 || positionals[0].length>400) throw new Error('Usage: node rag.mjs [--model TAG] "question (3–400 characters)"');
  const model = values.model === undefined ? null : modelName(values.model);
  const result = await answer(positionals[0], model ? messages=>localChat(model,messages) : null);
  console.log(JSON.stringify({ ...result, model, answer:result.sources.map(({id,text})=>'['+id+'] '+text).join(' ') || 'Not answered from the retrieved evidence.' },null,2));
  if (result.status==='model-rejected') process.exitCode=1;
} catch (error) {
  console.error(error.message);
  process.exitCode=1;
}
