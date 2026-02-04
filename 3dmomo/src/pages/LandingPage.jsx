import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
    const navigate = useNavigate();

    const cards = [
        { title: "Mechanical Eng", desc: "Simulation & Assembly", icon: "fa-gears", color: "text-blue-400", bg: "bg-blue-500/10" },
        { title: "Bio-Technology", desc: "Molecular Structures", icon: "fa-dna", color: "text-purple-400", bg: "bg-purple-500/10" },
        { title: "Cloud Computing", desc: "Server Architecture", icon: "fa-cloud", color: "text-gray-300", bg: "bg-white/10" },
        { title: "AI Development", desc: "Neural Networks", icon: "fa-brain", color: "text-blue-500", bg: "bg-blue-600/10" },
        { title: "Architecture", desc: "Structural Dynamics", icon: "fa-city", color: "text-blue-300", bg: "bg-blue-400/10" },
        { title: "Electronics", desc: "Circuit Design", icon: "fa-microchip", color: "text-white", bg: "bg-white/5" },
        { title: "Data Analytics", desc: "Processing", icon: "fa-chart-pie", color: "text-yellow-400", bg: "bg-yellow-500/10" },
        { title: "Security", desc: "Encryption", icon: "fa-shield-halved", color: "text-indigo-400", bg: "bg-indigo-500/10" },
    ];

    return (
        <div className="min-h-screen w-full relative bg-deep-space text-white overflow-hidden font-sans">

            {/* ✨ 배경 빛 번짐 효과 (상단만 유지) ✨ */}
            <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
            <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] bg-accent-gold/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* 네비게이션 */}
            <nav className="w-full flex items-center justify-between px-10 py-8 relative z-50">
                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-lg">S</div>
                    <span className="text-xl font-bold tracking-wide">SIMVEX</span>
                </div>
                <div className="hidden md:flex gap-10 text-sm font-medium text-gray-300">
                    {['Home', 'About', 'Portfolio', 'Contact'].map(item => (
                        <button key={item} className="hover:text-white hover:drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] transition-all">
                            {item}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => navigate('/learning')}
                    className="bg-white text-black font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all text-sm"
                >
                    Get Started
                </button>
            </nav>

            {/* 메인 컨텐츠 */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20 relative z-10">

                {/* 히어로 섹션 */}
                <div className="glass-card rounded-[3rem] p-12 md:p-20 mb-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden transition-all duration-500">
                    <div className="max-w-2xl z-10">
                        <h1 className="text-6xl md:text-8xl font-medium leading-tight mb-6 tracking-tight">
                            Innovate.<br/>
                            Elevate.<br/>
                            <span className="text-gradient-gold font-bold">Transform.</span>
                        </h1>
                        <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
                            Simvex provides realistic 3D engineering simulations.
                            Break down complexity and visualize mechanisms in real-time.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate('/learning')}
                                className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg shadow-white/10"
                            >
                                Explore Solutions
                            </button>
                            <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all">
                                <i className="fa-solid fa-arrow-down -rotate-45 text-white"></i>
                            </button>
                        </div>
                    </div>

                    {/* 오른쪽 3D 오브젝트 */}
                    <div className="hidden md:flex relative">
                        <div className="relative w-80 h-80">
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-accent-gold/20 rounded-full blur-3xl animate-pulse"></div>
                            <i className="fa-solid fa-cube text-[300px] text-white/5 drop-shadow-[0_20px_50px_rgba(255,255,255,0.15)] icon-3d transform rotate-12 hover:rotate-45 transition-transform duration-[2s]"></i>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl animate-bounce">
                                🧊
                            </div>
                        </div>
                    </div>
                </div>

                {/* 하단 카드 그리드 */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            onClick={() => navigate('/learning')}
                            className="glass-card p-8 rounded-[2rem] cursor-pointer group flex flex-col justify-between h-64 hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${card.bg} border border-white/5 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform icon-3d shadow-inner`}>
                                <i className={`fa-solid ${card.icon} ${card.color} drop-shadow-lg`}></i>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{card.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed font-light group-hover:text-gray-300">{card.desc}</p>
                            </div>

                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                                <i className="fa-solid fa-arrow-up-right text-white/50"></i>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}