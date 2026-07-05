import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Video, VideoOff, Mic, MicOff, PhoneOff, Monitor, Send, MessageSquare, FileText, Activity 
} from 'lucide-react';

export const VideoConsultation = () => {
  const { doctors, triggerToast } = useApp();
  const [activeCall, setActiveCall] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState(doctors[0]?.id || '');
  const [audioActive, setAudioActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  
  // Chat console states
  const [activePanel, setActivePanel] = useState('chat'); // chat vs notes
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  
  const doctor = doctors.find(doc => doc.id === selectedDocId) || doctors[0];
  const chatBottomRef = useRef(null);

  // Auto-scroll chat window
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleStartCall = () => {
    setActiveCall(true);
    setMessages([
      { sender: 'doctor', text: `Hello! I am ${doctor.name}. How are you feeling today?`, time: '10:00 AM' }
    ]);
    triggerToast('Connection Established', 'Secure encrypted tunnel activated.', 'success');
  };

  const handleEndCall = () => {
    setActiveCall(false);
    triggerToast('Call Finished', 'Video consultation ended.', 'info');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'patient', text: chatInput, time: '10:01 AM' };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulate doctor response after 2 seconds
    setTimeout(() => {
      let replyText = "Understood. I've noted down these details. Let me review your medical history.";
      if (chatInput.toLowerCase().includes('headache')) {
        replyText = "Headaches can be caused by dehydration or stress. Have you checked your blood pressure today?";
      } else if (chatInput.toLowerCase().includes('fever')) {
        replyText = "A mild fever is a normal immune response. Please keep monitoring your temperature.";
      }
      setMessages(prev => [...prev, { sender: 'doctor', text: replyText, time: '10:02 AM' }]);
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-left space-y-1">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          Secure Telehealth Consultations
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Simulated HD Video calling panel connecting patients with clinical specialists.
        </p>
      </div>

      {!activeCall ? (
        // Call Lobby
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm text-left space-y-6">
          <div className="text-center space-y-2">
            <div className="h-16 w-16 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-full flex items-center justify-center mx-auto">
              <Video className="h-8 w-8" />
            </div>
            <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-white">Telehealth Lobby</h3>
            <p className="text-xs text-slate-400">Select a specialist and initialize check-in procedures.</p>
          </div>

          {/* Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Select Doctor for Call</label>
            <select
              value={selectedDocId}
              onChange={(e) => setSelectedDocId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none"
            >
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
              ))}
            </select>
          </div>

          {/* Advisory warning */}
          <div className="bg-sky-50/50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30 rounded-2xl p-4 flex gap-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <Activity className="h-5 w-5 text-sky-500 flex-shrink-0 mt-0.5 animate-pulse" />
            <p>
              Please make sure your camera and microphone have permissions, and that you have a stable network connection before launching the HD consultation pipeline.
            </p>
          </div>

          <button
            onClick={handleStartCall}
            className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
          >
            Start Video Consultation
          </button>
        </div>
      ) : (
        // Active Call Simulator
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl min-h-[500px]">
          
          {/* Video Feeds (8 cols) */}
          <div className="lg:col-span-8 p-6 flex flex-col justify-between relative bg-slate-950">
            
            {/* Call Header Status */}
            <div className="flex justify-between items-center z-10">
              <span className="bg-slate-800/80 backdrop-blur px-3 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-750">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Connected: HD Secure</span>
              </span>
              <span className="bg-slate-800/80 backdrop-blur px-3 py-1 rounded-xl text-xs font-mono border border-slate-750">
                {doctor.name}
              </span>
            </div>

            {/* Simulated Streams */}
            <div className="my-8 flex-grow flex items-center justify-center min-h-[300px]">
              
              {/* Doctor stream */}
              <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
                <div className="h-28 w-28 rounded-full border-4 border-sky-500 overflow-hidden shadow-2xl relative">
                  <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-sky-500/10 animate-pulse"></div>
                </div>
                <h4 className="font-display font-bold text-lg">{doctor.name}</h4>
                <p className="text-xs text-slate-400">Consultation Session Active</p>
              </div>

              {/* Local Patient stream widget (Picture-in-picture) */}
              <div className="absolute bottom-20 right-6 h-28 w-36 rounded-2xl bg-slate-800 border-2 border-slate-700 overflow-hidden shadow-2xl flex items-center justify-center">
                {videoActive ? (
                  <div className="relative w-full h-full bg-slate-800 flex items-center justify-center">
                    <div className="h-10 w-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm">P</div>
                    <span className="absolute bottom-1.5 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] tracking-wider uppercase font-bold">You</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-slate-500">
                    <VideoOff className="h-5 w-5" />
                    <span className="text-[9px]">Camera Off</span>
                  </div>
                )}
              </div>

            </div>

            {/* Toolbar controls */}
            <div className="flex justify-center gap-3 z-10 pt-4 border-t border-slate-900">
              <button
                onClick={() => setAudioActive(!audioActive)}
                className={`p-3.5 rounded-full transition-colors cursor-pointer ${
                  audioActive ? 'bg-slate-850 hover:bg-slate-800 border border-slate-750' : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
                title={audioActive ? 'Mute Mic' : 'Unmute Mic'}
              >
                {audioActive ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </button>

              <button
                onClick={() => setVideoActive(!videoActive)}
                className={`p-3.5 rounded-full transition-colors cursor-pointer ${
                  videoActive ? 'bg-slate-850 hover:bg-slate-800 border border-slate-750' : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
                title={videoActive ? 'Stop Video' : 'Start Video'}
              >
                {videoActive ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </button>

              <button
                onClick={() => triggerToast('Screen Share', 'Screen sharing simulation.', 'info')}
                className="p-3.5 rounded-full bg-slate-850 hover:bg-slate-800 border border-slate-750 transition-colors cursor-pointer"
                title="Share Screen"
              >
                <Monitor className="h-5 w-5" />
              </button>

              <button
                onClick={handleEndCall}
                className="p-3.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer shadow-lg shadow-rose-950/50"
                title="End Consultation"
              >
                <PhoneOff className="h-5 w-5" />
              </button>
            </div>

          </div>

          {/* Right Console: Chat & Prescription Notes (4 cols) */}
          <div className="lg:col-span-4 bg-slate-900 border-l border-slate-850 flex flex-col min-h-[300px] lg:min-h-0 text-left">
            
            {/* Panel Tabs */}
            <div className="grid grid-cols-2 text-xs font-semibold border-b border-slate-850 text-center">
              <button
                onClick={() => setActivePanel('chat')}
                className={`py-3.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  activePanel === 'chat' ? 'border-sky-500 text-white bg-slate-850/40' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Text Chat</span>
              </button>
              <button
                onClick={() => setActivePanel('notes')}
                className={`py-3.5 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  activePanel === 'notes' ? 'border-sky-500 text-white bg-slate-850/40' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Consult Notes</span>
              </button>
            </div>

            {/* Content Pane */}
            <div className="flex-grow p-4 overflow-y-auto max-h-[350px] lg:max-h-[400px]">
              
              {activePanel === 'chat' && (
                <div className="space-y-3 text-xs">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex flex-col max-w-[85%] rounded-2xl p-3 leading-relaxed ${
                        msg.sender === 'doctor'
                          ? 'bg-slate-800 text-slate-200 self-start rounded-tl-none'
                          : 'bg-sky-500 text-white self-end rounded-tr-none ml-auto'
                      }`}
                    >
                      <span className="font-semibold block text-[10px] opacity-75 mb-0.5">
                        {msg.sender === 'doctor' ? doctor.name : 'You'}
                      </span>
                      <span>{msg.text}</span>
                    </div>
                  ))}
                  <div ref={chatBottomRef}></div>
                </div>
              )}

              {activePanel === 'notes' && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-slate-850 rounded-2xl border border-slate-800 space-y-2">
                    <h5 className="font-bold text-sky-400 uppercase tracking-wider text-[10px]">Active Symptoms</h5>
                    <p className="text-slate-300">General body check-up & mild seasonal symptoms.</p>
                  </div>
                  <div className="p-4 bg-slate-850 rounded-2xl border border-slate-800 space-y-2">
                    <h5 className="font-bold text-sky-400 uppercase tracking-wider text-[10px]">Clinical Guidelines</h5>
                    <ul className="space-y-1.5 text-slate-300 list-disc pl-3.5">
                      <li>Keep well hydrated (2-3L fluid daily)</li>
                      <li>Monitor systolic blood pressure at morning</li>
                      <li>Avoid heavy cardiovascular workouts for 3 days</li>
                    </ul>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom input console (chat tab only) */}
            {activePanel === 'chat' && (
              <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-850 flex gap-2">
                <input
                  type="text"
                  placeholder="Type message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-grow bg-slate-850 text-white placeholder-slate-500 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-sky-500 hover:bg-sky-650 text-white rounded-xl flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
