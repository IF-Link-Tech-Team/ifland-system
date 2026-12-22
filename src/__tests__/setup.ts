import { beforeEach, vi } from "vitest";
import { newFixture } from "./fixture";
import type { MockData } from "@/types";

// 内存中的 mock 数据副本
let memoryData: MockData;

beforeEach(() => {
  memoryData = newFixture();
});

// 拦截 mock-db 的读写，走内存而非文件，避免测试间文件竞争
vi.mock("@/lib/mock-db", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/mock-db")>();
  return {
    ...original,
    readMockData: () => memoryData,
    writeMockData: (data: MockData) => { memoryData = data; },
  };
});
