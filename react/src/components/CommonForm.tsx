import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import type { SubmitHandler, SubmitErrorHandler } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { getData } from "../utils/common";
import type { Inputs } from "../types/inputs.type";

export default function CommonForm() {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);
  const defaultValues = {
    slashTextEn: "",
    textJa: "",
    slashTextJa: "",
    notes: "",
  };

  const keysArray: number[] = data.size ? Array.from(data.keys()) : [];
  let nextId: number = data.size ? keysArray[keysArray.length - 1] : 0;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<Inputs>({
    defaultValues,
    mode: "onChange",
  });

  const onsubmit: SubmitHandler<Inputs> = (values) => {
    ++nextId;
    data.set(nextId, values);
    localStorage.setItem(
      "EnglishLearningEnhancerData",
      JSON.stringify([...data])
    );
    setData(data);
  };
  const onerror: SubmitErrorHandler<Inputs> = (err) => console.log(err);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <Form onSubmit={handleSubmit(onsubmit, onerror)} noValidate>
      <Form.Group className="mb-3" controlId="slashTextEn">
        <Form.Label htmlFor="slashTextEn">
          <p>
            英文（スラッシュ付き）
            <br />
            ※「 / 」で区切ってください
          </p>
        </Form.Label>
        <Form.Control
          as="textarea"
          rows={5}
          {...register("slashTextEn", {
            required: "必須です",
            pattern: {
              value: /\s\/\s/,
              message: "「 / 」で区切ってください",
            },
          })}
        />
        <div className="text-danger pt-2">{errors.slashTextEn?.message}</div>
      </Form.Group>

      <Form.Group className="mb-3" controlId="textJa">
        <Form.Label htmlFor="textJa">
          <p>日本語訳</p>
        </Form.Label>
        <Form.Control
          as="textarea"
          rows={5}
          {...register("textJa", {
            required: "必須です",
          })}
        />
        <div className="text-danger pt-2">{errors.textJa?.message}</div>
      </Form.Group>

      <Form.Group className="mb-3" controlId="slashTextJa">
        <Form.Label htmlFor="slashTextJa">
          <p>
            スラッシュ訳
            <br />
            ※「 / 」で区切ってください
            <br />
            スラッシュ付き英文と対応する位置に日本語訳を入力してください
          </p>
        </Form.Label>
        <Form.Control
          as="textarea"
          rows={5}
          {...register("slashTextJa", {
            required: "必須です",
            pattern: { value: /\s\/\s/, message: "「 / 」で区切ってください" },
          })}
        />
        <div className="text-danger pt-2">{errors.slashTextJa?.message}</div>
      </Form.Group>

      <Form.Group className="mb-2" controlId="notes">
        <Form.Label htmlFor="notes">
          <p>
            備考（ヒント）
            <br />
            ※スラッシュ付き写経で同じタイミングでヒントを出したい場合は「,」で区切って、スラッシュ付き英文と対応する位置にヒントを入力ください
          </p>
        </Form.Label>
        <Form.Control as="textarea" rows={5} />
      </Form.Group>

      <div className="text-center">
        <Button variant="primary" type="submit" className="py-3 px-5">
          登録
        </Button>
      </div>
    </Form>
  );
}
