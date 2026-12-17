import dotenv from "dotenv";
dotenv.config();
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

export const embeddings = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.index("company-policy");

export const namespace = "novabyte-policy";

export const getVectorStore = () =>
  PineconeStore.fromExistingIndex(embeddings, { pineconeIndex, namespace });
