import React, { useState, useEffect, useTransition } from 'react';
import { 
    DotsIcon, BodyTextIcon, AlignLeftIcon, BoldIcon, ItalicIcon, UnderlineIcon, 
    StrikethroughIcon, LinkIcon, ListUnorderedIcon, QuoteIcon, CodeIcon, ChevronLeftIcon, 
    ChevronRightIcon, ApplyIcon, KeepIcon, RegenerateIcon
} from './icons/EditorIcons';
import { GoogleGenAI } from "@google/genai";

const strategyPhases = [
    {
        title: 'AI Integration Strategy: Phase 1',
        text: "Our initial phase focuses on identifying high-impact areas for AI integration. We analyze existing workflows, data infrastructure, and business goals to create a strategic roadmap. This ensures that our custom AI solutions are not just technologically advanced, but are tailored to deliver measurable ROI and a distinct competitive advantage."
    },
    {
        title: 'AI Integration Strategy: Phase 2',
        text: "In the development phase, our team designs and builds bespoke AI and machine learning models tailored to your unique data and business challenges, prioritizing scalability and performance."
    },
    {
        title: 'AI Integration Strategy: Phase 3',
        text: "The integration phase ensures your new AI capabilities connect perfectly with your existing software, databases, and operational workflows for a smooth, non-disruptive rollout."
    },
    {
        title: 'AI Integration Strategy: Phase 4',
        text: "Post-deployment, we focus on performance analytics. We track key metrics to demonstrate measurable ROI and continuously optimize the solution to ensure it evolves with your business."
    }
];

const TYPING_SPEED = 50;
const DELETING_SPEED = 30;
const PAUSE_DURATION = 2000;

const HeroUICard: React.FC = () => {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLooping, setIsLooping] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        if (!isLooping) return;

        const handleTyping = () => {
            const currentPhase = strategyPhases[phaseIndex];
            const fullText = currentPhase.text;

            if (isDeleting) {
                if (displayedText.length > 0) {
                    setDisplayedText(prev => prev.substring(0, prev.length - 1));
                } else {
                    setIsDeleting(false);
                    setPhaseIndex(prev => (prev + 1) % strategyPhases.length);
                }
            } else {
                if (displayedText.length < fullText.length) {
                    setDisplayedText(prev => fullText.substring(0, prev.length + 1));
                } else {
                    setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
                }
            }
        };

        const timeoutId = setTimeout(handleTyping, isDeleting ? DELETING_SPEED : TYPING_SPEED);

        return () => clearTimeout(timeoutId);
    }, [displayedText, isDeleting, phaseIndex, isLooping]);

    const handleRegenerate = async () => {
        setIsLooping(false); // Stop the typing animation
        setIsLoading(true);
        try {
            const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
            const response = await ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: `Rewrite this paragraph about AI strategy to be more persuasive for a C-suite executive. Keep it a similar length:\n\n"${strategyPhases[phaseIndex].text}"`,
            });
            startTransition(() => {
                setDisplayedText(response.text);
            });
        } catch (error) {
            console.error("Error regenerating content:", error);
            setIsLooping(true); // Resume loop on error
        } finally {
            setIsLoading(false);
        }
    };

    const currentTitle = isLooping ? strategyPhases[phaseIndex].title : "AI Integration Strategy: Generated Insight";
    const textToDisplay = displayedText;

    return (
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl ring-1 ring-white/20 p-6 text-left">
            <div className="flex items-start gap-4">
                <button className="text-gray-400 hover:text-gray-600">
                    <DotsIcon />
                </button>
                <div className="flex-grow min-h-[140px]">
                    <h2 className="font-semibold text-gray-800">{currentTitle}</h2>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                       {textToDisplay.split('measurable ROI').length > 1 ? 
                        <>
                            {textToDisplay.split('measurable ROI')[0]}
                            <span className="bg-cyan-100/70 text-cyan-800 px-1 py-0.5 rounded">measurable ROI</span>
                            {textToDisplay.split('measurable ROI')[1]}
                        </> : textToDisplay
                       }
                       <span className="inline-block w-0.5 h-4 bg-gray-700 animate-pulse ml-1" />
                    </p>
                </div>
            </div>
            <div className="mt-4 border-t border-gray-200/80 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-3 text-gray-500">
                    <BodyTextIcon />
                    <div className="h-5 w-px bg-gray-300"></div>
                    <BoldIcon />
                    <ItalicIcon />
                    <UnderlineIcon />
                    <StrikethroughIcon />
                    <LinkIcon />
                    <div className="h-5 w-px bg-gray-300"></div>
                    <ListUnorderedIcon />
                    <QuoteIcon />
                    <CodeIcon />
                    <div className="h-5 w-px bg-gray-300"></div>
                    <ChevronLeftIcon />
                    <ChevronRightIcon />
                </div>
            </div>
             <div className="mt-4 border-t border-gray-200/80 pt-4 flex flex-wrap items-center gap-4 text-sm">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-cyan-100/70 text-cyan-800 font-medium hover:bg-cyan-200/80 transition-colors">
                    <ApplyIcon />
                    <span>Apply Changes</span>
                </button>
                 <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-gray-600 font-medium hover:bg-gray-200/50 transition-colors">
                    <KeepIcon />
                    <span>Keep Previous Text</span>
                </button>
                 <button 
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md text-gray-600 font-medium hover:bg-gray-200/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleRegenerate}
                    disabled={isLoading}
                >
                    <RegenerateIcon className={isLoading ? 'animate-spin' : ''}/>
                    <span>{isLoading ? 'Generating...' : 'Regenerate'}</span>
                </button>
            </div>
        </div>
    );
};

export default HeroUICard;