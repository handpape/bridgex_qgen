import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { AppStateContext } from "../App";

export const SampleInputScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state, setState } = useContext(AppStateContext);
  const [inputs, setInputs] = useState<string[]>(
    state.samples.length > 0 ? state.samples : [""],
  );

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };
  const addInput = () => {
    setInputs([...inputs, ""]);
  };
  const removeInput = (index: number) => {
    if (inputs.length === 1) {
      setInputs([""]);
      return;
    }
    const newInputs = inputs.filter((_, i) => i !== index);
    setInputs(newInputs);
  };

  const handleNext = () => {
    const validInputs = inputs.filter((i) => i.trim().length > 0);
    if (validInputs.length === 0) {
      // You might want to use a toast here
      alert("최소 1개의 샘플 지문을 입력해주세요.");
      return;
    }
    setState((prev) => ({ ...prev, samples: validInputs }));
    navigate("/create/step2");
  };

  return (
    <div className="flex flex-col h-full bg-base-200">
      <div className="flex-1 flex justify-center py-8 px-4 sm:px-6">
        <div className="w-full max-w-4xl flex flex-col gap-8">
          {/* Steps Component */}
          <div className="flex justify-center w-full mb-4">
            <ul className="steps w-full">
              <li className="step step-primary">샘플 입력</li>
              <li className="step">설정</li>
              <li className="step">결과 확인</li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black text-base-content tracking-tight">
              샘플 문항 입력
            </h1>
            <p className="text-base-content/60 mt-2">
              AI가 학습할 샘플 지문을 최소 1개 이상 입력해 주세요.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {inputs.map((input, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-sm border border-base-300"
              >
                <div className="card-body p-5">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg">샘플 {index + 1}</h3>
                    <button
                      onClick={() => removeInput(index)}
                      className="btn btn-ghost btn-sm btn-circle text-base-content/50 hover:text-error"
                      aria-label="delete"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                  <textarea
                    value={input}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    placeholder="이곳에 샘플 지문을 붙여넣거나 입력하세요."
                    className="textarea textarea-bordered w-full min-h-[160px] text-base leading-relaxed"
                  ></textarea>
                </div>
              </div>
            ))}

            <button
              onClick={addInput}
              className="btn btn-outline btn-block border-dashed border-2 h-14"
            >
              <span className="material-symbols-outlined">add</span>
              샘플 추가하기
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 bg-base-100 border-t border-base-300 py-4 px-6 flex justify-center z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="w-full max-w-4xl flex justify-end">
          <Button
            onClick={handleNext}
            disabled={inputs.every((i) => i.trim().length === 0)}
            variant="primary"
            className="gap-2"
          >
            다음 단계로
            <span className="material-symbols-outlined">arrow_forward</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
