import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { AppStateContext } from '../App';
import { QuestionType } from '../types';
import { generateQuestions } from '../services/aiService';

export const ConfigScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state, setState } = useContext(AppStateContext);
  const [selectedType, setSelectedType] = useState<QuestionType | null>(state.type);
  const [count, setCount] = useState<number>(state.count || 10);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!selectedType) return;
    setLoading(true);

    try {
      // Call Gemini Service
      const questions = await generateQuestions(state.samples, selectedType, count);

      setState(prev => ({
          ...prev,
          type: selectedType,
          count: count,
          generatedQuestions: questions
      }));

      navigate('/create/result');
    } catch (error) {
      console.error("Failed to generate questions:", error);
      alert("문제 생성 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const TypeCard = ({ type, title, desc }: { type: QuestionType, title: string, desc: string }) => (
    <div 
        onClick={() => setSelectedType(type)}
        className={`card cursor-pointer border-2 transition-all hover:shadow-lg ${selectedType === type ? 'border-primary bg-primary/5' : 'border-base-300 bg-base-100'}`}
    >
        <div className="card-body">
            <div className="flex justify-between items-start">
                <h3 className={`card-title ${selectedType === type ? 'text-primary' : ''}`}>{title}</h3>
                <input 
                    type="radio" 
                    name="type-radio" 
                    className="radio radio-primary" 
                    checked={selectedType === type} 
                    readOnly 
                />
            </div>
            <p className="text-base-content/70 text-sm mt-2">{desc}</p>
        </div>
    </div>
  );

  if (loading) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center bg-base-200 min-h-screen">
            <span className="loading loading-spinner loading-lg text-primary mb-6"></span>
            <h2 className="text-2xl font-bold mb-2">문제를 생성하고 있습니다...</h2>
            <p className="text-base-content/60">AI가 지문을 분석하여 최적의 문제를 만들고 있습니다.</p>
        </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full bg-base-200 items-center py-10 px-4">
        <div className="w-full max-w-3xl">
             {/* Steps Component */}
             <div className="flex justify-center w-full mb-8">
                <ul className="steps w-full">
                    <li className="step step-primary">샘플 입력</li>
                    <li className="step step-primary">설정</li>
                    <li className="step">결과 확인</li>
                </ul>
            </div>

            <div className="text-center md:text-left mb-8">
                 <h1 className="text-3xl font-black tracking-tight mb-2">문항 유형 및 개수 선택</h1>
                 <p className="text-base-content/60">생성하고 싶은 문항의 유형과 개수를 지정해주세요.</p>
            </div>

            <div className="flex flex-col gap-8">
                {/* Section 1 */}
                <div className="card bg-base-100 shadow-sm p-6">
                    <h2 className="text-xl font-bold mb-4">1. 유형 선택</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <TypeCard 
                            type={QuestionType.CSAT} 
                            title="수능형" 
                            desc="사고력과 종합적 이해를 평가하는 유형" 
                        />
                        <TypeCard 
                            type={QuestionType.SCHOOL} 
                            title="내신형" 
                            desc="교과 개념의 정확한 암기와 이해를 묻는 유형" 
                        />
                        <TypeCard 
                            type={QuestionType.WORKBOOK} 
                            title="워크북" 
                            desc="개념 학습과 반복적인 연습을 위한 유형" 
                        />
                    </div>
                </div>

                {/* Section 2 */}
                <div className="card bg-base-100 shadow-sm p-6">
                    <h2 className="text-xl font-bold mb-4">2. 개수 선택</h2>
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="label-text font-medium">생성할 문항 수</span>
                        </label>
                        <input 
                            type="number" 
                            min="1" max="50"
                            value={count}
                            onChange={(e) => setCount(parseInt(e.target.value) || 0)}
                            className="input input-bordered w-full text-lg"
                        />
                        <label className="label">
                            <span className="label-text-alt">최대 50문항까지 생성 가능합니다.</span>
                        </label>
                    </div>
                </div>

                <Button 
                    onClick={handleGenerate}
                    disabled={!selectedType || count < 1}
                    fullWidth 
                    variant="primary"
                    size="lg"
                    className="shadow-lg"
                    icon="auto_awesome"
                >
                    문제 생성하기
                </Button>
            </div>
        </div>
    </div>
  );
};