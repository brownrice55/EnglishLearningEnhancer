import type { Inputs } from "../types/inputs.type";
export function getData() {
  let data = new Map<number, Inputs>();
  const dataFromLocalStorage: string | null = localStorage.getItem(
    "EnglishLearningEnhancerData"
  );
  if (dataFromLocalStorage !== "undefined") {
    let dataJson: any;
    if (typeof dataFromLocalStorage === "string") {
      dataJson = JSON.parse(dataFromLocalStorage);
    } else {
      dataJson = null;
    }
    data = new Map(dataJson);
  }
  return data;
}

export function getRandomIndexArray(aData: Map<number, Inputs>) {
  const data = aData;
  const array = Array.from(data.keys());
  for (let cnt = array.length - 1; cnt > 0; --cnt) {
    const random = Math.floor(Math.random() * (cnt + 1));
    [array[cnt], array[random]] = [array[random], array[cnt]];
  }
  return array;
}

export function handleToAddPage() {
  window.location.href = "/add";
}
