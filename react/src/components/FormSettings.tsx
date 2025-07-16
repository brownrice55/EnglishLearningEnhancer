import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import type { SubmitHandler, SubmitErrorHandler } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { getData } from "../utils/common";
import type { Inputs } from "../types/inputs.type";

type FormProps = {
  selectedKey: number;
  isCompleted?: boolean;
  onUpdate?: (value: boolean) => void;
};

export default function FormSettings({
  selectedKey,
  isCompleted,
  onUpdate,
}: FormProps) {
  const originalData = getData();
  const [data, setData] = useState<Map<number, Inputs>>(originalData);
  let selectedData: Inputs | undefined;
  if (selectedKey) {
    selectedData = data.get(selectedKey);
  }
  const defaultValues = {
    slashTextEn: "",
    textJa: "",
    slashTextJa: "",
    notes: "",
    isChecked: false,
  };

  const btnText: string = selectedKey ? "上書き保存する" : "登録する";

  const keysArray: number[] = data.size ? Array.from(data.keys()) : [];
  let nextId: number = selectedKey
    ? selectedKey
    : data.size
    ? keysArray[keysArray.length - 1]
    : 0;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  const onsubmit: SubmitHandler<Inputs> = (values) => {
    if (!selectedKey) {
      ++nextId;
    }
    if (!selectedKey) {
      values.isChecked = false;
    }
    values.textEn = values.slashTextEn.replace(/\//g, " ").replace(/\s+/g, " ");
    data.set(nextId, values);
    localStorage.setItem(
      "EnglishLearningEnhancerData",
      JSON.stringify([...data])
    );
    setData(data);
    if (selectedKey && onUpdate) {
      onUpdate(!isCompleted);
    }
  };
  const onerror: SubmitErrorHandler<Inputs> = (err) => console.log(err);

  const handleCancel = () => {
    if (selectedKey && onUpdate) {
      onUpdate(!isCompleted);
    }
  };

  useEffect(() => {
    if (selectedKey) {
      const selectedData = data.get(selectedKey);
      if (selectedData) {
        reset(selectedData);
      }
    } else {
      reset({ slashTextEn: "", textJa: "", slashTextJa: "", notes: "" });
    }
  }, [selectedKey, selectedData, reset]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <Form onSubmit={handleSubmit(onsubmit, onerror)} noValidate>
      <Form.Group className="mb-3">
        <Form.Label htmlFor="slashTextEn">
          <p>
            英文（スラッシュ付き）
            <br />
            ※「/」で区切ってください
          </p>
        </Form.Label>
        <Form.Control
          id="slashTextEn"
          as="textarea"
          rows={5}
          {...register("slashTextEn", {
            required: "必須です",
            pattern: {
              value: /\//,
              message: "「/」で区切ってください",
            },
          })}
        />
        <div className="text-danger pt-2">{errors.slashTextEn?.message}</div>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label htmlFor="textJa">
          <p>日本語訳</p>
        </Form.Label>
        <Form.Control
          id="textJa"
          as="textarea"
          rows={5}
          {...register("textJa", {
            required: "必須です",
          })}
        />
        <div className="text-danger pt-2">{errors.textJa?.message}</div>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label htmlFor="slashTextJa">
          <p>
            スラッシュ訳
            <br />
            ※「/」で区切ってください
            <br />
            スラッシュ付き英文と対応する位置に日本語訳を入力してください
          </p>
        </Form.Label>
        <Form.Control
          id="slashTextJa"
          as="textarea"
          rows={5}
          {...register("slashTextJa", {
            required: "必須です",
            pattern: { value: /\//, message: "「/」で区切ってください" },
          })}
        />
        <div className="text-danger pt-2">{errors.slashTextJa?.message}</div>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label htmlFor="notes">
          <p>
            備考（ヒント）
            <br />
            ※スラッシュ付き写経で同じタイミングでヒントを出したい場合は「,」で区切って、スラッシュ付き英文と対応する位置にヒントを入力ください
          </p>
        </Form.Label>
        <Form.Control
          id="notes"
          as="textarea"
          rows={5}
          {...register("notes")}
        />
      </Form.Group>

      {selectedKey ? (
        <Form.Group className="mb-3">
          <Form.Check
            inline
            id="isChecked"
            label="たくさん練習したい"
            {...register("isChecked")}
          />
        </Form.Group>
      ) : (
        ""
      )}

      <div className="text-center">
        {selectedKey && selectedData ? (
          <Button
            variant="primary"
            type="submit"
            className="py-3 px-4 me-4"
            onClick={handleCancel}
          >
            キャンセルする
          </Button>
        ) : (
          ""
        )}
        <Button variant="primary" type="submit" className="py-3 px-5">
          {btnText}
        </Button>
      </div>
    </Form>
  );
}
