import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Exam } from '../types';

const MOCK_EXAMS: Exam[] = [
  { id: '1', title: '2023년 1학기 중간고사 - 수학 I', count: 25, date: '2023.10.27' },
  { id: '2', title: '2023년 1학기 중간고사 - 영어', count: 30, date: '2023.10.25' },
  { id: '3', title: '2023년 1학기 기말고사 - 국어', count: 20, date: '2023.10.22' },
  { id: '4', title: '2022년 2학기 중간고사 - 과학', count: 25, date: '2023.10.21' },
  { id: '5', title: '모의고사 1회 - 역사', count: 35, date: '2023.10.19' },
];

export const DashboardScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="text-3xl font-black tracking-tight">시험지 목록</h1>
            <Button onClick={() => navigate('/create/step1')} variant="primary" icon="add">새 시험지 만들기</Button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="join w-full">
                <div className="relative w-full">
                   <label className="input input-bordered flex items-center gap-2 w-full join-item">
                     <span className="material-symbols-outlined text-base-content/50">search</span>
                     <input type="text" className="grow" placeholder="시험지 제목으로 검색..." />
                   </label>
                </div>
            </div>
            <div className="join">
                <select className="select select-bordered join-item">
                    <option>최신순</option>
                    <option>오래된순</option>
                </select>
                <select className="select select-bordered join-item">
                    <option>이름순</option>
                    <option>문항수순</option>
                </select>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-base-100 rounded-box shadow">
            <table className="table">
                {/* head */}
                <thead className="bg-base-200">
                    <tr>
                        <th>제목</th>
                        <th>문항 수</th>
                        <th>생성일</th>
                        <th className="text-right">관리</th>
                    </tr>
                </thead>
                <tbody>
                    {MOCK_EXAMS.map((exam) => (
                        <tr key={exam.id} className="hover">
                            <td className="font-bold">{exam.title}</td>
                            <td>
                                <div className="badge badge-ghost">{exam.count} 문항</div>
                            </td>
                            <td className="text-base-content/70">{exam.date}</td>
                            <td className="text-right">
                                <div className="join">
                                    <button className="btn btn-ghost btn-xs join-item">수정</button>
                                    <button className="btn btn-ghost btn-xs text-error join-item">삭제</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-4">
            <div className="join">
                <button className="join-item btn">«</button>
                <button className="join-item btn btn-active">1</button>
                <button className="join-item btn">2</button>
                <button className="join-item btn">3</button>
                <button className="join-item btn disabled">...</button>
                <button className="join-item btn">10</button>
                <button className="join-item btn">»</button>
            </div>
        </div>
    </div>
  );
};