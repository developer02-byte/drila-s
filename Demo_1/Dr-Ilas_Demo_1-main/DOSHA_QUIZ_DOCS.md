# Dosha Quiz Documentation

## Overview
The Dosha Quiz is an interactive tool designed to help users identify their Ayurvedic body constitution (Prakriti). It consists of 20 multiple-choice questions that evaluate various physical, physiological, and psychological characteristics.

## Quiz Logic & Scoring

### Scoring System
Each question has 3 options, corresponding to the three doshas:
- **Vata**
- **Pitta**
- **Kapha**

Assigning a point value to each option helps determine the dominant dosha.
- **Vata Option**: Adds 3 points to the Vata score.
- **Pitta Option**: Adds 3 points to the Pitta score.
- **Kapha Option**: Adds 3 points to the Kapha score.

*Note: In the current implementation, each selected option contributes exclusively to one dosha score.*

### Result Calculation
1. The user answers all 20 questions.
2. The system sums the scores for Vata, Pitta, and Kapha.
3. The total score is calculated as `Vata + Pitta + Kapha`.
4. The percentage for each dosha is calculated: `(Dosha Score / Total Score) * 100`.
5. The dosha with the highest percentage is identified as the **Dominant Dosha**.

---

## Question List

### 1. Body Frame
**Purpose:** Evaluates physical build and weight tendencies.
- **Option A:** Thin, light, hard to gain weight (Vata: 3)
- **Option B:** Medium build, moderate weight (Pitta: 3)
- **Option C:** Large frame, easy to gain weight (Kapha: 3)

### 2. Skin Type
**Purpose:** Assesses skin texture and temperature.
- **Option A:** Dry, rough, thin, cool (Vata: 3)
- **Option B:** Warm, oily, prone to rashes/acne (Pitta: 3)
- **Option C:** Thick, moist, smooth, cool (Kapha: 3)

### 3. Hair Characteristics
**Purpose:** Evaluates hair texture and health.
- **Option A:** Dry, thin, brittle (Vata: 3)
- **Option B:** Fine, oily, early graying/thinning (Pitta: 3)
- **Option C:** Thick, oily, lustrous, wavy (Kapha: 3)

### 4. Appetite
**Purpose:** Assesses hunger patterns and digestive fire consistency.
- **Option A:** Variable, sometimes forget to eat (Vata: 3)
- **Option B:** Strong, get irritable if meals delayed (Pitta: 3)
- **Option C:** Steady, can skip meals easily (Kapha: 3)

### 5. Digestion
**Purpose:** Evaluates digestive efficiency and common issues.
- **Option A:** Irregular, prone to gas and bloating (Vata: 3)
- **Option B:** Strong, quick, sometimes acidic (Pitta: 3)
- **Option C:** Slow but steady (Kapha: 3)

### 6. Energy Levels
**Purpose:** Measures stamina and energy fluctuation.
- **Option A:** Comes in bursts, tire easily (Vata: 3)
- **Option B:** Moderate, steady energy (Pitta: 3)
- **Option C:** High stamina, slow to start (Kapha: 3)

### 7. Stress Response
**Purpose:** Identifies emotional reaction to stress.
- **Option A:** Anxious, worried, overwhelmed (Vata: 3)
- **Option B:** Irritable, angry, frustrated (Pitta: 3)
- **Option C:** Calm, withdrawn, depressed (Kapha: 3)

### 8. Sleep Quality
**Purpose:** Assesses sleep depth and duration.
- **Option A:** Light, interrupted, difficulty falling asleep (Vata: 3)
- **Option B:** Moderate, wake up easily (Pitta: 3)
- **Option C:** Deep, long, hard to wake up (Kapha: 3)

### 9. Learning & Memory
**Purpose:** Evaluates cognitive processing and retention.
- **Option A:** Learn quickly, forget quickly (Vata: 3)
- **Option B:** Sharp intellect, good retention (Pitta: 3)
- **Option C:** Learn slowly, excellent long-term memory (Kapha: 3)

### 10. Speaking Style
**Purpose:** Observes speech patterns.
- **Option A:** Fast, talkative, scattered (Vata: 3)
- **Option B:** Sharp, precise, argumentative (Pitta: 3)
- **Option C:** Slow, melodious, thoughtful (Kapha: 3)

### 11. Weather Preference
**Purpose:** Identifies sensitivity to environmental conditions.
- **Option A:** Prefer warm, dislike cold and wind (Vata: 3)
- **Option B:** Prefer cool, dislike heat (Pitta: 3)
- **Option C:** Prefer warm and dry, dislike cold and damp (Kapha: 3)

### 12. Personality Type
**Purpose:** Assesses general temperament.
- **Option A:** Creative, enthusiastic, changeable (Vata: 3)
- **Option B:** Ambitious, focused, competitive (Pitta: 3)
- **Option C:** Calm, steady, loyal (Kapha: 3)

### 13. Decision Making
**Purpose:** Evaluates decision-making speed and improved consistency.
- **Option A:** Quickly, often change mind (Vata: 3)
- **Option B:** Decisively, stick to decisions (Pitta: 3)
- **Option C:** Slowly, after much deliberation (Kapha: 3)

### 14. Exercise Preference
**Purpose:** Identifies preferred physical activity style.
- **Option A:** Light, varied activities (Vata: 3)
- **Option B:** Moderate to intense, competitive (Pitta: 3)
- **Option C:** Steady, endurance activities (Kapha: 3)

### 15. Joint Health
**Purpose:** Evaluates joint structure and flexibility.
- **Option A:** Thin, prominent, crack easily (Vata: 3)
- **Option B:** Moderate, flexible (Pitta: 3)
- **Option C:** Large, well-padded, stable (Kapha: 3)

### 16. Body Temperature
**Purpose:** Assesses internal thermal regulation.
- **Option A:** Cold hands and feet (Vata: 3)
- **Option B:** Warm, perspire easily (Pitta: 3)
- **Option C:** Cool, moderate perspiration (Kapha: 3)

### 17. Spending Habits
**Purpose:** Correlates financial behavior with dosha tendencies.
- **Option A:** Impulsively, on small things (Vata: 3)
- **Option B:** On luxury items, quality (Pitta: 3)
- **Option C:** Carefully, save regularly (Kapha: 3)

### 18. Walking Pace
**Purpose:** Observes physical movement gait.
- **Option A:** Quick, light steps (Vata: 3)
- **Option B:** Moderate, purposeful (Pitta: 3)
- **Option C:** Slow, steady, graceful (Kapha: 3)

### 19. Handling Change
**Purpose:** Assesses adaptability.
- **Option A:** Love change and variety (Vata: 3)
- **Option B:** Adapt if it makes sense (Pitta: 3)
- **Option C:** Prefer routine and stability (Kapha: 3)

### 20. Emotional Nature
**Purpose:** Identifies dominant emotional state.
- **Option A:** Enthusiastic, but worry easily (Vata: 3)
- **Option B:** Passionate, intense emotions (Pitta: 3)
- **Option C:** Calm, sentimental, attached (Kapha: 3)

---

## Result Interpretation

After the quiz, the user is presented with their dominant dosha and a breakdown of their constitution.

### Vata Dominant
- **Qualities:** Air & Space
- **Key Traits:** Creative, energetic, quick-thinking.
- **Balancing Tips:** Warm, nourishing foods; regular routines; calming activities.

### Pitta Dominant
- **Qualities:** Fire & Water
- **Key Traits:** Intelligent, focused, determined.
- **Balancing Tips:** Cooling foods; moderation; non-competitive activities.

### Kapha Dominant
- **Qualities:** Earth & Water
- **Key Traits:** Calm, stable, nurturing.
- **Balancing Tips:** Light, warm foods; vigorous exercise; variety.

---

## Disclaimer
This quiz conforms to standard Ayurvedic principles but serves as an educational tool only. It is **not** a diagnostic instrument. Users are explicitly advised that this tool does not replace professional medical advice, diagnosis, or treatment from a qualified Ayurvedic practitioner.
