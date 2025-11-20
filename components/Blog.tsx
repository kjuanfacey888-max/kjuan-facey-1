
import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { GoogleGenAI, Type } from "@google/genai";

const Tag: React.FC<{ children: string; color: string }> = ({ children, color }) => (
    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${color}`}>
        {children}
    </span>
);

interface BlogCardData {
    img: string;
    title: string;
    tag: string;
    tagColor: string;
}

const initialBlogPosts: BlogCardData[] = [
    { img: "https://images.unsplash.com/photo-1620712943543-95fc6962c8ce?q=80&w=1200&auto=format&fit=crop", title: "Is Your Data Infrastructure Ready for AI?", tag: "Strategy", tagColor: "bg-blue-100 text-blue-800" },
    { img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", title: "Calculating the True ROI of an AI Project", tag: "ROI", tagColor: "bg-yellow-100 text-yellow-800" },
    { img: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1200&auto=format&fit=crop", title: "How to Choose the Right LLM for Your Business", tag: "Technology", tagColor: "bg-green-100 text-green-800" },
    { img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop", title: "AI Ethics: A Practical Guide for Business Leaders", tag: "Innovation", tagColor: "bg-purple-100 text-purple-800" },
];

const tagColorMap: { [key: string]: string } = {
    Strategy: "bg-blue-100 text-blue-800",
    ROI: "bg-yellow-100 text-yellow-800",
    Technology: "bg-green-100 text-green-800",
    Innovation: "bg-purple-100 text-purple-800",
};

const BlogCard: React.FC<BlogCardData> = ({img, title, tag, tagColor}) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1 h-full flex flex-col">
        <img src={img} alt={title} className="w-full h-48 object-cover" />
        <div className="p-6 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-gray-900 flex-grow">{title}</h3>
            <div className="mt-4">
                <Tag color={tagColor}>{tag}</Tag>
            </div>
        </div>
    </div>
);

const Blog: React.FC = () => {
    const [posts, setPosts] = useState<BlogCardData[]>(initialBlogPosts);
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerateIdeas = async () => {
        setIsLoading(true);
        try {
            const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: "Generate 4 creative and engaging blog post ideas for business leaders about AI implementation and strategy. For each idea, provide a title, a relevant single-word tag from these categories: 'Strategy', 'Technology', 'ROI', 'Innovation', and a 2-3 word image search query that visually represents the title.",
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            ideas: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        title: { type: Type.STRING },
                                        tag: { type: Type.STRING },
                                        imageQuery: { type: Type.STRING },
                                    },
                                    required: ["title", "tag", "imageQuery"],
                                },
                            },
                        },
                        required: ["ideas"],
                    },
                },
            });

            const result = JSON.parse(response.text);
            const newPosts = result.ideas.map((idea: any) => ({
                title: idea.title,
                tag: idea.tag,
                img: `https://source.unsplash.com/400x300/?${encodeURIComponent(idea.imageQuery)}&sig=${Math.random()}`,
                tagColor: tagColorMap[idea.tag] || "bg-gray-100 text-gray-800",
            }));
            setPosts(newPosts);

        } catch (error) {
            console.error("Error generating blog ideas:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Insights</h3>
                    <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">The Future of Business, Powered by AI</h2>
                    <div className="mt-6">
                        <button 
                            onClick={handleGenerateIdeas}
                            disabled={isLoading}
                            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                        >
                            <svg className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                            </svg>
                            {isLoading ? 'Generating...' : 'Generate New Ideas with AI'}
                        </button>
                    </div>
                </AnimatedSection>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <AnimatedSection>
                        <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full">
                            <img src="https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1200&auto=format&fit=crop" alt="Generative AI" className="w-full object-cover" />
                            <div className="p-8">
                                <Tag color="bg-gray-200 text-gray-800">Must Read</Tag>
                                <h3 className="mt-4 text-3xl font-bold text-gray-900">How Generative AI is Reshaping Customer Service</h3>
                                <p className="mt-3 text-gray-600">Explore the transformative impact of GenAI on support teams and customer satisfaction.</p>
                                <div className="mt-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop&facepad=2&fit=facearea" alt="Dhyna Phils" className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-semibold text-gray-900">Dhyna Phils</p>
                                            <p className="text-sm text-gray-500">Lead AI Strategist</p>
                                        </div>
                                    </div>
                                    <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">Featured</span>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {posts.map((post, index) => (
                            <AnimatedSection key={index} delay={`delay-${200 * (index + 1)}`}>
                                <BlogCard {...post} />
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Blog;