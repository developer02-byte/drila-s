import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Sparkles, Wind, Flame, Mountain } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

interface Question {
    id: number;
    question: string;
    options: {
        text: string;
        vata: number;
        pitta: number;
        kapha: number;
    }[];
}

const questions: Question[] = [
    {
        id: 1,
        question: "What best describes your body frame?",
        options: [
            { text: "Thin, light, hard to gain weight", vata: 3, pitta: 0, kapha: 0 },
            { text: "Medium build, moderate weight", vata: 0, pitta: 3, kapha: 0 },
            { text: "Large frame, easy to gain weight", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 2,
        question: "How would you describe your skin?",
        options: [
            { text: "Dry, rough, thin, cool", vata: 3, pitta: 0, kapha: 0 },
            { text: "Warm, oily, prone to rashes/acne", vata: 0, pitta: 3, kapha: 0 },
            { text: "Thick, moist, smooth, cool", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 3,
        question: "What is your hair like?",
        options: [
            { text: "Dry, thin, brittle", vata: 3, pitta: 0, kapha: 0 },
            { text: "Fine, oily, early graying/thinning", vata: 0, pitta: 3, kapha: 0 },
            { text: "Thick, oily, lustrous, wavy", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 4,
        question: "How is your appetite?",
        options: [
            { text: "Variable, sometimes forget to eat", vata: 3, pitta: 0, kapha: 0 },
            { text: "Strong, get irritable if meals delayed", vata: 0, pitta: 3, kapha: 0 },
            { text: "Steady, can skip meals easily", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 5,
        question: "How is your digestion?",
        options: [
            { text: "Irregular, prone to gas and bloating", vata: 3, pitta: 0, kapha: 0 },
            { text: "Strong, quick, sometimes acidic", vata: 0, pitta: 3, kapha: 0 },
            { text: "Slow but steady", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 6,
        question: "What is your energy level like?",
        options: [
            { text: "Comes in bursts, tire easily", vata: 3, pitta: 0, kapha: 0 },
            { text: "Moderate, steady energy", vata: 0, pitta: 3, kapha: 0 },
            { text: "High stamina, slow to start", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 7,
        question: "How do you handle stress?",
        options: [
            { text: "Anxious, worried, overwhelmed", vata: 3, pitta: 0, kapha: 0 },
            { text: "Irritable, angry, frustrated", vata: 0, pitta: 3, kapha: 0 },
            { text: "Calm, withdrawn, depressed", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 8,
        question: "How is your sleep?",
        options: [
            { text: "Light, interrupted, difficulty falling asleep", vata: 3, pitta: 0, kapha: 0 },
            { text: "Moderate, wake up easily", vata: 0, pitta: 3, kapha: 0 },
            { text: "Deep, long, hard to wake up", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 9,
        question: "How do you learn and remember?",
        options: [
            { text: "Learn quickly, forget quickly", vata: 3, pitta: 0, kapha: 0 },
            { text: "Sharp intellect, good retention", vata: 0, pitta: 3, kapha: 0 },
            { text: "Learn slowly, excellent long-term memory", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 10,
        question: "What is your speaking style?",
        options: [
            { text: "Fast, talkative, scattered", vata: 3, pitta: 0, kapha: 0 },
            { text: "Sharp, precise, argumentative", vata: 0, pitta: 3, kapha: 0 },
            { text: "Slow, melodious, thoughtful", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 11,
        question: "How do you prefer weather?",
        options: [
            { text: "Prefer warm, dislike cold and wind", vata: 3, pitta: 0, kapha: 0 },
            { text: "Prefer cool, dislike heat", vata: 0, pitta: 3, kapha: 0 },
            { text: "Prefer warm and dry, dislike cold and damp", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 12,
        question: "What describes your personality?",
        options: [
            { text: "Creative, enthusiastic, changeable", vata: 3, pitta: 0, kapha: 0 },
            { text: "Ambitious, focused, competitive", vata: 0, pitta: 3, kapha: 0 },
            { text: "Calm, steady, loyal", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 13,
        question: "How do you make decisions?",
        options: [
            { text: "Quickly, often change mind", vata: 3, pitta: 0, kapha: 0 },
            { text: "Decisively, stick to decisions", vata: 0, pitta: 3, kapha: 0 },
            { text: "Slowly, after much deliberation", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 14,
        question: "What is your exercise preference?",
        options: [
            { text: "Light, varied activities", vata: 3, pitta: 0, kapha: 0 },
            { text: "Moderate to intense, competitive", vata: 0, pitta: 3, kapha: 0 },
            { text: "Steady, endurance activities", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 15,
        question: "How are your joints?",
        options: [
            { text: "Thin, prominent, crack easily", vata: 3, pitta: 0, kapha: 0 },
            { text: "Moderate, flexible", vata: 0, pitta: 3, kapha: 0 },
            { text: "Large, well-padded, stable", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 16,
        question: "What is your body temperature?",
        options: [
            { text: "Cold hands and feet", vata: 3, pitta: 0, kapha: 0 },
            { text: "Warm, perspire easily", vata: 0, pitta: 3, kapha: 0 },
            { text: "Cool, moderate perspiration", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 17,
        question: "How do you spend money?",
        options: [
            { text: "Impulsively, on small things", vata: 3, pitta: 0, kapha: 0 },
            { text: "On luxury items, quality", vata: 0, pitta: 3, kapha: 0 },
            { text: "Carefully, save regularly", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 18,
        question: "What is your walking pace?",
        options: [
            { text: "Quick, light steps", vata: 3, pitta: 0, kapha: 0 },
            { text: "Moderate, purposeful", vata: 0, pitta: 3, kapha: 0 },
            { text: "Slow, steady, graceful", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 19,
        question: "How do you handle change?",
        options: [
            { text: "Love change and variety", vata: 3, pitta: 0, kapha: 0 },
            { text: "Adapt if it makes sense", vata: 0, pitta: 3, kapha: 0 },
            { text: "Prefer routine and stability", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
    {
        id: 20,
        question: "What is your emotional nature?",
        options: [
            { text: "Enthusiastic, but worry easily", vata: 3, pitta: 0, kapha: 0 },
            { text: "Passionate, intense emotions", vata: 0, pitta: 3, kapha: 0 },
            { text: "Calm, sentimental, attached", vata: 0, pitta: 0, kapha: 3 },
        ],
    },
];

const DoshaQuiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [showResults, setShowResults] = useState(false);

    const handleAnswer = (optionIndex: number) => {
        setAnswers({ ...answers, [currentQuestion]: optionIndex });
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResults();
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const calculateResults = () => {
        let vataScore = 0;
        let pittaScore = 0;
        let kaphaScore = 0;

        Object.entries(answers).forEach(([questionIndex, optionIndex]) => {
            const question = questions[parseInt(questionIndex)];
            const option = question.options[optionIndex];
            vataScore += option.vata;
            pittaScore += option.pitta;
            kaphaScore += option.kapha;
        });

        setResults({ vata: vataScore, pitta: pittaScore, kapha: kaphaScore });
        setShowResults(true);
    };

    const [results, setResults] = useState({ vata: 0, pitta: 0, kapha: 0 });

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const currentQ = questions[currentQuestion];
    const hasAnswer = answers[currentQuestion] !== undefined;

    if (showResults) {
        return <QuizResults results={results} onRestart={() => {
            setCurrentQuestion(0);
            setAnswers({});
            setShowResults(false);
        }} />;
    }

    return (
        <Layout>
            <div className="min-h-screen bg-section py-20">
                <div className="container mx-auto px-4 max-w-3xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <p className="text-primary text-sm font-semibold tracking-wider uppercase">
                                Discover Your Constitution
                            </p>
                        </div>
                        <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
                            Identify Your Dosha
                        </h1>
                        <p className="text-muted-foreground">
                            Answer 20 questions to discover your unique Ayurvedic constitution
                        </p>
                    </motion.div>

                    {/* Progress Bar */}
                    <div className="mb-8">
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                            <span>Question {currentQuestion + 1} of {questions.length}</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>

                    {/* Question Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="glass-strong rounded-2xl p-8 md:p-10 shadow-elevated mb-8"
                        >
                            <h2 className="font-heading text-2xl font-bold text-foreground mb-8">
                                {currentQ.question}
                            </h2>

                            <RadioGroup
                                value={answers[currentQuestion]?.toString()}
                                onValueChange={(value) => handleAnswer(parseInt(value))}
                            >
                                <div className="space-y-4">
                                    {currentQ.options.map((option, index) => (
                                        <div key={index} className="relative">
                                            <RadioGroupItem
                                                value={index.toString()}
                                                id={`option-${index}`}
                                                className="peer sr-only"
                                            />
                                            <Label
                                                htmlFor={`option-${index}`}
                                                className="flex items-center gap-4 p-4 rounded-xl border-2 border-border bg-background/30 cursor-pointer transition-all hover:border-primary/40 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10"
                                            >
                                                <div className="w-5 h-5 rounded-full border-2 border-border peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary flex items-center justify-center">
                                                    <div className="w-2 h-2 rounded-full bg-primary-foreground opacity-0 peer-data-[state=checked]:opacity-100" />
                                                </div>
                                                <span className="text-foreground flex-1">{option.text}</span>
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </RadioGroup>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between gap-4">
                        <Button
                            variant="outline"
                            onClick={handlePrevious}
                            disabled={currentQuestion === 0}
                            className="gap-2"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Previous
                        </Button>
                        <Button
                            onClick={handleNext}
                            disabled={!hasAnswer}
                            className="gap-2 bg-primary hover:bg-primary/90"
                        >
                            {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Disclaimer */}
                    <p className="text-xs text-muted-foreground text-center mt-12 max-w-2xl mx-auto">
                        <strong>Disclaimer:</strong> This quiz is for informational and educational purposes only.
                        It is not a substitute for professional medical advice, diagnosis, or treatment.
                        For an accurate assessment of your Prakriti (constitution), please consult with our qualified Ayurvedic practitioners.
                    </p>
                </div>
            </div>
        </Layout>
    );
};

const QuizResults = ({ results, onRestart }: { results: { vata: number; pitta: number; kapha: number }; onRestart: () => void }) => {
    const total = results.vata + results.pitta + results.kapha;
    const percentages = {
        vata: Math.round((results.vata / total) * 100),
        pitta: Math.round((results.pitta / total) * 100),
        kapha: Math.round((results.kapha / total) * 100),
    };

    const dominant = Object.entries(percentages).sort((a, b) => b[1] - a[1])[0][0];
    const doshaInfo: Record<string, any> = {
        vata: {
            name: "Vata",
            icon: Wind,
            color: "from-blue-500/20 to-purple-500/20",
            description: "You are creative, energetic, and quick-thinking. Vata types are characterized by the qualities of air and space.",
            characteristics: [
                "Light, thin build",
                "Creative and enthusiastic",
                "Quick mind, restless",
                "Irregular appetite and digestion",
                "Light, interrupted sleep",
            ],
            balancingTips: [
                "Eat warm, nourishing, grounding foods",
                "Maintain regular routines",
                "Practice calming activities like yoga and meditation",
                "Stay warm and avoid cold, windy weather",
                "Get adequate rest and sleep",
            ],
        },
        pitta: {
            name: "Pitta",
            icon: Flame,
            color: "from-orange-500/20 to-red-500/20",
            description: "You are intelligent, focused, and determined. Pitta types are characterized by the qualities of fire and water.",
            characteristics: [
                "Medium build, good muscle tone",
                "Sharp intellect and focus",
                "Strong appetite and digestion",
                "Warm body temperature",
                "Competitive and goal-oriented",
            ],
            balancingTips: [
                "Eat cooling, fresh foods",
                "Avoid excessive heat and sun",
                "Practice moderation in work and exercise",
                "Engage in calming, non-competitive activities",
                "Avoid spicy, oily, and fried foods",
            ],
        },
        kapha: {
            name: "Kapha",
            icon: Mountain,
            color: "from-green-500/20 to-emerald-500/20",
            description: "You are calm, stable, and nurturing. Kapha types are characterized by the qualities of earth and water.",
            characteristics: [
                "Larger, sturdy build",
                "Calm and steady temperament",
                "Strong stamina and endurance",
                "Slow but steady digestion",
                "Deep, long sleep",
            ],
            balancingTips: [
                "Eat light, warm, and spicy foods",
                "Engage in regular vigorous exercise",
                "Avoid heavy, oily, and cold foods",
                "Stay active and avoid oversleeping",
                "Seek variety and stimulation",
            ],
        },
    };

    const info = doshaInfo[dominant];
    const DoshaIcon = info.icon;

    return (
        <Layout>
            <div className="min-h-screen bg-section py-20">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Results Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${info.color} flex items-center justify-center">
                            <DoshaIcon className="w-10 h-10 text-primary" />
                        </div>
                        <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
                            Your Dominant Dosha: {info.name}
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            {info.description}
                        </p>
                    </motion.div>

                    {/* Dosha Percentages */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-strong rounded-2xl p-8 mb-8"
                    >
                        <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">
                            Your Dosha Distribution
                        </h2>
                        <div className="space-y-6">
                            {Object.entries(percentages).map(([dosha, percentage], index) => {
                                const DoshaIconSmall = doshaInfo[dosha].icon;
                                return (
                                    <div key={dosha}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-semibold text-foreground capitalize flex items-center gap-2">
                                                {DoshaIconSmall && <DoshaIconSmall className="w-4 h-4" />}
                                                {doshaInfo[dosha].name}
                                            </span>
                                            <span className="text-primary font-bold">{percentage}%</span>
                                        </div>
                                        <div className="h-3 bg-background/50 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${percentage}%` }}
                                                transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Characteristics */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass rounded-2xl p-8 mb-8"
                    >
                        <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                            Typical Characteristics
                        </h3>
                        <ul className="space-y-2">
                            {info.characteristics.map((char: string, index: number) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <span className="text-primary mt-1">✓</span>
                                    <span>{char}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Balancing Tips */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass rounded-2xl p-8 mb-8"
                    >
                        <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                            Balancing Tips for {info.name}
                        </h3>
                        <ul className="space-y-2">
                            {info.balancingTips.map((tip: string, index: number) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <span className="text-primary mt-1">•</span>
                                    <span>{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="glass-strong rounded-2xl p-8 md:p-12 text-center shadow-elevated"
                    >
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-gradient-gold mb-4">
                            Get Personalized Guidance
                        </h2>
                        <p className="text-muted-foreground mb-8 leading-relaxed">
                            This quiz provides general insights. For a comprehensive Prakriti assessment and personalized treatment plan, consult with our experienced Ayurvedic doctors.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-neon"
                            >
                                Book Consultation
                            </a>
                            <button
                                onClick={onRestart}
                                className="inline-flex items-center justify-center px-8 py-3 rounded-lg glass border border-primary/20 text-foreground font-semibold hover:border-primary/40 transition-all duration-300"
                            >
                                Retake Quiz
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </Layout>
    );
};

export default DoshaQuiz;
