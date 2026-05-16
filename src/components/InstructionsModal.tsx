import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import { Info } from "lucide-react";

export function InstructionsModal() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <Button 
        isIconOnly 
        variant="flat" 
        onPress={onOpen}
        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="How to play"
      >
        <Info className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
      </Button>

      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl" scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 text-2xl font-black text-cyan-600 dark:text-cyan-400">
                How to Play Mahjong Bet
              </ModalHeader>
              <ModalBody className="text-gray-700 dark:text-gray-300">
                <p className="font-medium text-lg mb-2">
                  Welcome to Mahjong Bet! The goal is simple: predict whether the next drawn hand will have a higher or lower total value than your current hand.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">🀄 Tile Values</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Number Tiles (Bamboo, Character, Dots):</strong> Value exactly matches their face value (1 to 9).</li>
                      <li><strong>Special Tiles (Winds, Dragons):</strong> These start with a base value of <strong>5</strong>.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">📈 Dynamic Scaling</h3>
                    <p>
                      Special tiles (Winds and Dragons) are dynamic! 
                      If you win a bet, their value <strong>increases by 1</strong>. 
                      If you lose a bet, their value <strong>decreases by 1</strong>.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">💰 Betting & Scoring</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Winning a bet grants you <strong>+100 points</strong>.</li>
                      <li>Losing a bet deducts <strong>-50 points</strong>.</li>
                      <li>A tie results in 0 points and does not affect dynamic tile values.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">🛑 Game Over Conditions</h3>
                    <p>The game ends immediately if either of these occur:</p>
                    <ul className="list-disc pl-5 space-y-1 text-red-600 dark:text-red-400 font-medium">
                      <li>Any dynamic tile (Wind or Dragon) reaches a value of exactly <strong>0</strong> or exactly <strong>10</strong>.</li>
                      <li>The Draw Pile is emptied and forced to reshuffle for the <strong>3rd time</strong>.</li>
                    </ul>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="primary" variant="shadow" onPress={onClose} className="font-bold">
                  Got it! Let's play
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
