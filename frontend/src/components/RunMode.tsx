import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, SkipForward, SkipBack, Check, RotateCcw, Volume2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type Step = {
  title: string;
  duration: number;
  voiceCue?: string;
};

type RoutineBlock = {
  id: string;
  type: "motivational" | "exercise" | "cognitive";
  title: string;
  durationMinutes: number;
  difficulty: "easy" | "medium" | "hard";
  progress: number;
  steps: Step[];
};

type RunModeProps = {
  isOpen: boolean;
  block: RoutineBlock | null;
  onClose: () => void;
  onComplete: (blockId: string) => void;
  onNextBlock?: () => void;
  nextBlockTitle?: string;
};

export function RunMode({ isOpen, block, onClose, onComplete, onNextBlock, nextBlockTitle }: RunModeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [block?.id]);

  useEffect(() => {
    if (block && currentStep < block.steps.length) {
      setTimeRemaining(block.steps[currentStep].duration * 60);
    }
  }, [currentStep, block]);

  useEffect(() => {
    if (!isPlaying || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (block && currentStep < block.steps.length - 1) {
            setCurrentStep(currentStep + 1);
            return block.steps[currentStep + 1].duration * 60;
          } else {
            setIsPlaying(false);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, timeRemaining, currentStep, block]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleNext = () => {
    if (block && currentStep < block.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setIsPlaying(false);
    }
  };

  const handleComplete = () => {
    if (block) {
      onComplete(block.id);
      onClose();
    }
  };

  const handleResetStep = () => {
    if (block) {
      setTimeRemaining(block.steps[currentStep].duration * 60);
      setIsPlaying(false);
    }
  };

  const speakCue = () => {
    const cue = block?.steps[currentStep]?.voiceCue || block?.steps[currentStep]?.title;
    if (cue && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(cue));
    }
  };

  if (!block) return null;

  const progress = block.steps.length > 0 
    ? ((currentStep + 1) / block.steps.length) * 100 
    : 0;
  const currentStepData = block.steps[currentStep];
  const stepTotalSeconds = currentStepData ? currentStepData.duration * 60 : 1;
  const ringFraction = Math.max(0, Math.min(1, timeRemaining / stepTotalSeconds));
  const ringCircumference = 2 * Math.PI * 84;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl"
          >
            <Card className="p-8 backdrop-blur-xl bg-card/95 border-card-border shadow-2xl">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4"
                onClick={onClose}
                data-testid="button-close-run-mode"
              >
                <X className="h-5 w-5" />
              </Button>

              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">{block.title}</h2>
                <p className="text-muted-foreground">
                  Step {currentStep + 1} of {block.steps.length}
                </p>
              </div>

              <div className="mb-8">
                <Progress value={progress} className="h-3 mb-2" />
                <div className="text-sm text-muted-foreground text-center">
                  {Math.round(progress)}% Complete
                </div>
              </div>

              {currentStepData && (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center mb-8"
                >
                  <h3 className="text-2xl font-semibold mb-4" data-testid="text-current-step">
                    {currentStepData.title}
                  </h3>
                  <div className="relative mx-auto mb-4 h-48 w-48">
                    <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                      <circle cx="100" cy="100" r="84" fill="none" strokeWidth="12" className="stroke-secondary" />
                      <circle
                        cx="100" cy="100" r="84" fill="none" strokeWidth="12" strokeLinecap="round"
                        className="stroke-primary transition-all duration-1000"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringCircumference * (1 - ringFraction)}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-5xl font-mono font-bold text-primary" data-testid="text-timer">
                        {formatTime(timeRemaining)}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        of {currentStepData.duration} min step
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={speakCue} data-testid="button-speak-cue">
                    <Volume2 className="mr-2 h-4 w-4" /> Hear voice cue
                  </Button>
                  {currentStepData.voiceCue && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-lg text-primary italic"
                      data-testid="text-voice-cue"
                    >
                      "{currentStepData.voiceCue}"
                    </motion.p>
                  )}
                </motion.div>
              )}

              {/* Step dots: tap any step to jump to it */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {block.steps.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrentStep(i); setIsPlaying(false); }}
                    className={`rounded-full px-3 py-1 text-xs border transition-colors ${
                      i === currentStep
                        ? "bg-primary text-primary-foreground border-primary"
                        : i < currentStep
                          ? "bg-primary/10 border-primary/30"
                          : "border-border text-muted-foreground"
                    }`}
                    data-testid={`button-step-dot-${i}`}
                  >
                    {i + 1}. {step.title.length > 22 ? step.title.slice(0, 22) + "…" : step.title}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  data-testid="button-prev-step"
                >
                  <SkipBack className="mr-2 h-4 w-4" /> Previous step
                </Button>
                <Button variant="ghost" size="icon" onClick={handleResetStep} data-testid="button-reset-step" title="Restart this step">
                  <RotateCcw className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  className="h-16 w-16 rounded-full"
                  onClick={() => setIsPlaying(!isPlaying)}
                  data-testid="button-play-pause"
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="h-8 w-8" />
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleNext}
                  disabled={currentStep === block.steps.length - 1}
                  data-testid="button-next-step"
                >
                  Next step <SkipForward className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Move to the next routine in the plan */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={handleComplete}
                  data-testid="button-complete-anytime"
                >
                  <Check className="mr-2 h-4 w-4" /> Mark routine complete
                </Button>
                {onNextBlock && (
                  <Button className="flex-1" onClick={onNextBlock} data-testid="button-next-routine">
                    Next routine{nextBlockTitle ? `: ${nextBlockTitle.slice(0, 28)}` : ""}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>

              {currentStep === block.steps.length - 1 && timeRemaining === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <Button onClick={handleComplete} className="w-full" data-testid="button-complete-routine">
                    <Check className="mr-2 h-5 w-5" />
                    Mark as Complete
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
