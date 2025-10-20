
import React, { useState, useRef, useEffect } from 'react';
import { STUDENT_DATA } from './data/mockData';
import { getAssistantResponse } from './services/geminiService';
import type { Student, IepTimeline, IepGoal, Service, SpedDocument, Communication, Session, ChatMessage } from './types';

const Header: React.FC = () => (
  <header className="bg-card-light dark:bg-card-dark border-b border-border-light dark:border-border-dark sticky top-0 z-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-primary">
             <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
            <h1 className="text-2xl font-bold text-foreground-light dark:text-foreground-dark">EduTrack</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-primary" href="#">Dashboard</a>
            <a className="text-sm font-medium text-primary" href="#">Students</a>
            <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-primary" href="#">Reports</a>
            <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-primary" href="#">Resources</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="rounded-full p-2 hover:bg-primary/10 dark:hover:bg-primary/20">
            <span className="material-symbols-outlined text-subtle-light dark:text-subtle-dark">notifications</span>
          </button>
          <img alt="User avatar" className="h-10 w-10 rounded-full" src="https://picsum.photos/id/237/40/40"/>
        </div>
      </div>
    </div>
  </header>
);

const IepTimelineCard: React.FC<{ timeline: IepTimeline }> = ({ timeline }) => (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm">
        <div className="px-4 py-5 sm:px-6"><h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">IEP Timeline</h3></div>
        <div className="border-t border-border-light dark:border-border-dark px-4 py-5 sm:p-0">
            <dl className="sm:divide-y sm:divide-border-light dark:sm:divide-border-dark">
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:py-5 sm:px-6">
                    <dt className="text-sm font-medium text-subtle-light dark:text-subtle-dark">ARD/IEP Date</dt>
                    <dd className="mt-1 text-sm text-foreground-light dark:text-foreground-dark sm:col-span-2 sm:mt-0">{timeline.ardIepDate}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:py-5 sm:px-6">
                    <dt className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Annual Review Date</dt>
                    <dd className="mt-1 text-sm text-foreground-light dark:text-foreground-dark sm:col-span-2 sm:mt-0">{timeline.annualReviewDate}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:py-5 sm:px-6">
                    <dt className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Re-evaluation Date</dt>
                    <dd className="mt-1 text-sm text-foreground-light dark:text-foreground-dark sm:col-span-2 sm:mt-0">{timeline.reevaluationDate}</dd>
                </div>
            </dl>
        </div>
    </div>
);

const IepGoalAlignmentCard: React.FC<{ goals: IepGoal[] }> = ({ goals }) => (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm table-container">
        <div className="px-4 py-5 sm:px-6"><h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">IEP Goal Alignment</h3></div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
                <thead className="bg-background-light dark:bg-background-dark">
                    <tr>
                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark sm:pl-6">Goal</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark">Progress</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark hidden sm:table-cell">Last Updated</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark bg-card-light dark:bg-card-dark">
                    {goals.map(goal => (
                        <tr key={goal.id}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-foreground-light dark:text-foreground-dark sm:pl-6">{goal.goal}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-subtle-light dark:text-subtle-dark">
                                <div className="flex items-center gap-2">
                                    <div className="w-full bg-background-light dark:bg-background-dark rounded-full h-2.5">
                                        <div className="bg-primary h-2.5 rounded-full" style={{ width: `${goal.progress}%` }}></div>
                                    </div>
                                    <span className="font-medium text-foreground-light dark:text-foreground-dark">{goal.progress}%</span>
                                </div>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-subtle-light dark:text-subtle-dark hidden sm:table-cell">{goal.lastUpdated}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const SessionLogCard: React.FC<{ sessions: Session[] }> = ({ sessions }) => (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm table-container">
        <div className="px-4 py-5 sm:px-6"><h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">Session Log</h3></div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
                <thead className="bg-background-light dark:bg-background-dark">
                    <tr>
                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark sm:pl-6">Date</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark">Service</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark hidden md:table-cell">Provider</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground-light dark:text-foreground-dark hidden sm:table-cell">Intervention</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark bg-card-light dark:bg-card-dark">
                    {sessions.map(session => (
                        <tr key={session.id}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-subtle-light dark:text-subtle-dark sm:pl-6">{session.date}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-foreground-light dark:text-foreground-dark">{session.service}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-subtle-light dark:text-subtle-dark hidden md:table-cell">{session.provider}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-subtle-light dark:text-subtle-dark hidden sm:table-cell">{session.intervention}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const ServiceMinutesCard: React.FC<{ services: Service[] }> = ({ services }) => (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm">
        <div className="px-4 py-5 sm:px-6"><h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">Service Minutes</h3></div>
        <div className="border-t border-border-light dark:border-border-dark px-4 py-5 space-y-4">
            {services.map(service => (
                <div key={service.id}>
                    <div className="flex justify-between text-sm font-medium text-subtle-light dark:text-subtle-dark">
                        <span>{service.name} ({service.provider})</span>
                        <span>{service.provided} / {service.total} min</span>
                    </div>
                    <div className="w-full bg-background-light dark:bg-background-dark rounded-full h-2 mt-1">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(service.provided / service.total) * 100}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const SpedDocumentsCard: React.FC<{ documents: SpedDocument[] }> = ({ documents }) => {
    const [expandedDoc, setExpandedDoc] = useState<string | null>(null);

    const toggleExpansion = (docId: string) => {
        setExpandedDoc(prev => (prev === docId ? null : docId));
    };

    return (
        <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm">
            <div className="flex items-center justify-between px-4 py-5 sm:px-6">
                <h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">SPED Documents</h3>
                <button className="flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/80">
                    <span className="material-symbols-outlined text-base">upload_file</span>
                    <span>Upload</span>
                </button>
            </div>
            <div className="border-t border-border-light dark:border-border-dark px-4 py-5">
                <ul className="space-y-1">
                    {documents.map(doc => (
                        <li key={doc.id}>
                            <div onClick={() => doc.history && toggleExpansion(doc.id)} className={`flex items-center justify-between p-2 rounded-md hover:bg-background-light dark:hover:bg-background-dark ${doc.history ? 'cursor-pointer' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary text-xl">description</span>
                                    <div className="text-sm">
                                        <p className="font-medium text-foreground-light dark:text-foreground-dark">{doc.name} {doc.version && <span className="text-xs text-subtle-light dark:text-subtle-dark">(v{doc.version})</span>}</p>
                                        <p className="text-xs text-subtle-light dark:text-subtle-dark">Uploaded: {doc.uploadDate} by {doc.uploader}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="p-1 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"><span className="material-symbols-outlined text-base">download</span></button>
                                    {doc.history && (
                                        <button className={`p-1 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary transition-transform duration-200 ${expandedDoc === doc.id ? 'rotate-180' : ''}`}>
                                            <span className="material-symbols-outlined">expand_more</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                            {doc.history && expandedDoc === doc.id && (
                                <div className="pl-8 pt-2">
                                    <ul className="space-y-2 border-l border-border-light dark:border-border-dark ml-3 pl-5">
                                        {doc.history.map(version => (
                                            <li key={version.id} className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-3">
                                                    <span className="material-symbols-outlined text-subtle-light dark:text-subtle-dark text-lg">history</span>
                                                    <div>
                                                        <p className="text-foreground-light dark:text-foreground-dark">{version.name}</p>
                                                        <p className="text-xs text-subtle-light dark:text-subtle-dark">Uploaded: {version.uploadDate} by {version.uploader}</p>
                                                    </div>
                                                </div>
                                                <button className="p-1 text-subtle-light dark:text-subtle-dark hover:text-primary dark:hover:text-primary"><span className="material-symbols-outlined text-base">download</span></button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const ParentCommunicationCard: React.FC<{ communications: Communication[] }> = ({ communications }) => (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm">
        <div className="px-4 py-5 sm:px-6"><h3 className="text-lg font-semibold leading-6 text-foreground-light dark:text-foreground-dark">Parent Communication</h3></div>
        <div className="border-t border-border-light dark:border-border-dark px-4 py-5 flow-root">
            <ul className="-mb-8" role="list">
                {communications.map((comm, index) => (
                    <li key={comm.id}>
                        <div className="relative pb-8">
                            {index !== communications.length - 1 && <span aria-hidden="true" className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-border-light dark:bg-border-dark"></span>}
                            <div className="relative flex space-x-3">
                                <div><span className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center ring-8 ring-card-light dark:ring-card-dark"><span className="material-symbols-outlined text-primary text-lg">forum</span></span></div>
                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                    <div><p className="text-sm text-subtle-light dark:text-subtle-dark">{comm.description} in <span className="font-medium text-foreground-light dark:text-foreground-dark">{comm.type}</span></p></div>
                                    <div className="whitespace-nowrap text-right text-sm text-subtle-light dark:text-subtle-dark"><time>{comm.date}</time></div>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const DataAssistant: React.FC<{ student: Student }> = ({ student }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', content: `Hello! How can I assist you with ${student.name}'s SPED data today?` }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (query?: string) => {
        const userMessage = query || input;
        if (!userMessage.trim() || isLoading) return;

        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await getAssistantResponse(student, userMessage);
            setMessages(prev => [...prev, { role: 'model', content: response }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', content: 'An error occurred. Please try again.' }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const examplePrompts = ["Show last 3 parent communications", "What are the upcoming IEP dates?", "List all service providers"];

    return (
        <div className="fixed bottom-0 right-0 left-0 z-30 bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark shadow-[0_-2px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_-2px_10px_rgba(0,0,0,0.2)]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between cursor-pointer py-3">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
                        <h3 className="text-lg font-semibold text-foreground-light dark:text-foreground-dark">SPED Data Assistant</h3>
                    </div>
                    <button className={`text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                        <span className="material-symbols-outlined">expand_less</span>
                    </button>
                </div>
                {isOpen && (
                    <div className="py-4 border-t border-border-light dark:border-border-dark">
                        <div className="max-h-64 overflow-y-auto space-y-4 mb-4 pr-2">
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                                    {msg.role === 'model' && <span className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center"><span className="material-symbols-outlined text-primary text-lg">smart_toy</span></span>}
                                    <div className={`rounded-lg p-3 max-w-md text-sm ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-background-light dark:bg-background-dark text-foreground-light dark:text-foreground-dark'}`}>
                                        <p>{msg.content}</p>
                                    </div>
                                    {msg.role === 'user' && <img alt="User avatar" className="h-8 w-8 rounded-full" src="https://picsum.photos/id/237/40/40"/>}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex gap-3">
                                    <span className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center"><span className="material-symbols-outlined text-primary text-lg">smart_toy</span></span>
                                    <div className="bg-background-light dark:bg-background-dark rounded-lg p-3 max-w-md text-sm">
                                        <div className="flex items-center space-x-1">
                                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="space-y-2 mb-3">
                            <div className="flex flex-wrap gap-2">
                                {examplePrompts.map(prompt => <button key={prompt} onClick={() => handleSend(prompt)} className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full hover:bg-primary/20 disabled:opacity-50" disabled={isLoading}>{prompt}</button>)}
                            </div>
                        </div>
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask about SPED data..."
                                className="w-full rounded-md border-0 bg-background-light dark:bg-background-dark py-2 pl-3 pr-10 text-foreground-light dark:text-foreground-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-subtle-light dark:placeholder:text-subtle-dark focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
                                disabled={isLoading}
                            />
                            <button onClick={() => handleSend()} className="absolute inset-y-0 right-0 flex items-center pr-3" disabled={isLoading}>
                                <span className="material-symbols-outlined text-subtle-light dark:text-subtle-dark hover:text-primary">send</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

function App() {
  const student = STUDENT_DATA;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 transition-all duration-300 pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col gap-8">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-foreground-light dark:text-foreground-dark">Student Profile: {student.name}</h2>
                        <p className="text-subtle-light dark:text-subtle-dark mt-1">ID: {student.id}</p>
                    </div>
                    <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/80">Export Profile</button>
                </div>
                <div className="border-b border-border-light dark:border-border-dark">
                    <nav aria-label="Tabs" className="-mb-px flex space-x-8">
                        <a href="#" className="border-primary text-primary whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium" aria-current="page">IEP Details</a>
                        <a href="#" className="border-transparent text-subtle-light dark:text-subtle-dark hover:text-primary hover:border-primary whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium">Overview</a>
                        <a href="#" className="border-transparent text-subtle-light dark:text-subtle-dark hover:text-primary hover:border-primary whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium">Attendance</a>
                        <a href="#" className="border-transparent text-subtle-light dark:text-subtle-dark hover:text-primary hover:border-primary whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium">Behavior</a>
                    </nav>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        <IepTimelineCard timeline={student.iepTimeline} />
                        <IepGoalAlignmentCard goals={student.iepGoals} />
                        <SessionLogCard sessions={student.sessionLog} />
                    </div>
                    <div className="lg:col-span-1 flex flex-col gap-8">
                        <ServiceMinutesCard services={student.serviceMinutes} />
                        <SpedDocumentsCard documents={student.documents} />
                        <ParentCommunicationCard communications={student.parentCommunications} />
                    </div>
                </div>
            </div>
        </div>
      </main>
      <DataAssistant student={student} />
    </div>
  );
}

export default App;
