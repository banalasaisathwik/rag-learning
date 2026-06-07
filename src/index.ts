import dotenv from 'dotenv';
dotenv.config()

import { chunks } from "./data/chunks";
import { embed } from "./embeddings/embed";
import { search } from './retrieval/search';

async function main() {
  const vectorStore  = [];
  console.log(chunks);
  
  for (const chunk of chunks) {
    
    const embedding = await embed(chunk);

    vectorStore.push({
      text: chunk,
      embedding,
    });
  }

  const results = await search("Why is Kafka reliable",vectorStore)

  for (const val of results){
    console.log(`predicted text is ${val.text} with score ${val.score} `);
  }
  
}

main();