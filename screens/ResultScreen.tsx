import React, { useContext } from 'react';
import { Button } from '../components/Button';
import { AppStateContext } from '../App';

export const ResultScreen: React.FC = () => {
  const { state } = useContext(AppStateContext);
  const questions = state.generatedQuestions;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8">
         {/* Steps Component */}
         <div className="flex justify-center w-full mb-8">
            <ul className="steps w-full">
                <li className="step step-primary">샘플 입력</li>
                <li className="step step-primary">설정</li>
                <li className="step step-primary">결과 확인</li>
            </ul>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <h1 className="text-3xl font-black tracking-tight">생성된 문제 결과</h1>
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" icon="check_box" className="btn-sm md:btn-md">확인 표시</Button>
                <Button variant="outline" icon="edit" className="btn-sm md:btn-md">수정</Button>
                <Button variant="outline" icon="download" className="btn-sm md:btn-md">다운로드</Button>
                <Button variant="primary" icon="content_copy" className="btn-sm md:btn-md">복사하기</Button>
            </div>
        </div>

        <div className="bg-base-100 rounded-box shadow-xl border border-base-200 overflow-hidden">
            <div className="max-h-[70vh] overflow-y-auto divide-y divide-base-200 scrollbar-thin scrollbar-thumb-base-300">
                {questions.map((q, index) => (
                    <div key={q.id} className="p-6 md:p-8 hover:bg-base-200/30 transition-colors">
                        {/* Question Header */}
                        <div className="flex gap-2 mb-4">
                            <span className="font-bold text-lg text-primary">{index + 1}.</span>
                            <span className="font-bold text-lg leading-relaxed">{q.question}</span>
                        </div>

                        {/* Passage */}
                        <div className="bg-base-200 p-6 rounded-lg border-l-4 border-primary/50 mb-6 text-base-content/80 leading-relaxed text-justify italic">
                            {q.passage}
                        </div>

                        {/* Choices */}
                        <div className="grid gap-3 mb-8">
                            {(q.choices || []).map((choice, i) => (
                                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 cursor-pointer group">
                                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${q.answer === i + 1 ? 'border-primary bg-primary text-primary-content' : 'border-base-300 text-base-content/60 group-hover:border-primary'}`}>
                                        {i + 1}
                                    </div>
                                    <span className={`${q.answer === i + 1 ? 'font-medium text-primary' : 'text-base-content'}`}>{choice}</span>
                                </div>
                            ))}
                        </div>

                        {/* Answer Key Section using Collapse/Alert style */}
                        <div className="collapse collapse-arrow border border-base-200 bg-base-100 rounded-box">
                            <input type="checkbox" /> 
                            <div className="collapse-title text-base font-medium flex items-center gap-2">
                                <span className="badge badge-primary">정답 및 해설</span>
                                <span className="text-sm text-base-content/50">클릭하여 확인하기</span>
                            </div>
                            <div className="collapse-content"> 
                                <p className="mb-2"><span className="font-bold">정답:</span> {q.answer}번</p>
                                <div className="bg-base-200/50 p-4 rounded text-sm text-base-content/80 leading-relaxed">
                                    {q.explanation}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {questions.length === 0 && (
                    <div className="hero py-20 bg-base-100">
                        <div className="hero-content text-center">
                            <div className="max-w-md">
                                <h1 className="text-2xl font-bold text-base-content/50">문제가 생성되지 않았습니다</h1>
                                <p className="py-6 text-base-content/50">다시 시도해주세요.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 pb-8">
            <div className="join">
                <button className="join-item btn">«</button>
                <button className="join-item btn btn-active">1</button>
                <button className="join-item btn">2</button>
                <button className="join-item btn">»</button>
            </div>
        </div>
    </div>
  );
};