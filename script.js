document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('hairLossCalculator');
    const resultsSection = document.getElementById('results');
    const scoreElement = document.getElementById('score');
    const meterFill = document.getElementById('meter-fill');
    const interpretationElement = document.getElementById('interpretation');
    const recalculateBtn = document.getElementById('recalculate');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateScore();
    });
    
    recalculateBtn.addEventListener('click', () => {
        resultsSection.classList.add('hidden');
        form.reset();
        form.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Handle the "None" checkbox in family history
    const familyCheckboxes = document.querySelectorAll('input[name="family"]');
    const noneCheckbox = document.querySelector('input[value="none"]');
    
    familyCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox.value === 'none' && checkbox.checked) {
                // If "None" is checked, uncheck all other options
                familyCheckboxes.forEach(cb => {
                    if (cb.value !== 'none') cb.checked = false;
                });
            } else if (checkbox.checked) {
                // If any other option is checked, uncheck "None"
                noneCheckbox.checked = false;
            }
        });
    });
    
    function calculateScore() {
        // 1. Get age value (18-100)
        const age = parseInt(document.getElementById('age').value);
        
        // 2. Get current hair loss severity (1-5)
        const severityValue = parseInt(document.querySelector('input[name="severity"]:checked').value);
        
        // 3. Get goal (stop vs reverse)
        const goal = document.querySelector('input[name="goal"]:checked').value;
        
        // 4. Get family history (multiple selections possible)
        const familySelections = Array.from(document.querySelectorAll('input[name="family"]:checked'))
            .map(checkbox => checkbox.value);
        
        // Calculate the score components
        
        // Age component: younger age = more aggressive
        // Scale: 18-25: 1.0, 26-35: 0.8, 36-45: 0.6, 46-55: 0.4, 56+: 0.2
        let ageComponent;
        if (age <= 25) ageComponent = 1.0;
        else if (age <= 35) ageComponent = 0.8;
        else if (age <= 45) ageComponent = 0.6;
        else if (age <= 55) ageComponent = 0.4;
        else ageComponent = 0.2;
        
        // Severity component: directly maps to the 1-5 scale
        const severityComponent = severityValue;
        
        // Goal component: wanting to reverse = more aggressive treatment needed
        const goalComponent = goal === 'reverse' ? 1.0 : 0.7;
        
        // Family history component: more relatives with hair loss = more aggressive
        let familyComponent = 0;
        
        if (familySelections.includes('none')) {
            familyComponent = 0.2; // No family history = less genetic predisposition
        } else {
            // Calculate based on number and type of relatives with hair loss
            if (familySelections.includes('father')) familyComponent += 0.3;
            if (familySelections.includes('grandfather_paternal')) familyComponent += 0.2;
            if (familySelections.includes('grandfather_maternal')) familyComponent += 0.2;
            if (familySelections.includes('uncle_paternal')) familyComponent += 0.15;
            if (familySelections.includes('uncle_maternal')) familyComponent += 0.15;
            
            // Cap at 1.0 maximum
            familyComponent = Math.min(familyComponent, 1.0);
        }
        
        // Calculate the weighted score
        // Weights: Severity (40%), Age (20%), Family History (30%), Goal (10%)
        const finalScore = (
            (severityComponent * 0.4) +
            (ageComponent * 0.2) +
            (familyComponent * 0.3) +
            (goalComponent * 0.1)
        );
        
        // Scale to 1-5 range and round to 1 decimal place
        const scaledScore = Math.min(Math.max(finalScore, 1), 5);
        const roundedScore = Math.round(scaledScore * 10) / 10;
        
        // Display the results
        scoreElement.textContent = roundedScore;
        meterFill.style.width = `${(roundedScore / 5) * 100}%`;
        
        // Show the appropriate interpretation
        interpretationElement.innerHTML = getInterpretation(roundedScore);
        
        // Show the results section
        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    function getInterpretation(score) {
        if (score < 1.5) {
            return `
                <p><strong>Low Aggressiveness (1-1.4)</strong>: Your hair loss appears to be progressing slowly. While treatment is still recommended to preserve your hair, you may be able to maintain your current hair with basic treatments.</p>
                <p>Recommended approach: Consider starting with over-the-counter minoxidil and/or basic hair care routines.</p>
            `;
        } else if (score < 2.5) {
            return `
                <p><strong>Mild Aggressiveness (1.5-2.4)</strong>: Your hair loss is showing signs of steady progression. Early intervention will help maintain your current hair and potentially regrow some lost hair.</p>
                <p>Recommended approach: Consider FDA-approved treatments like minoxidil and possibly consulting with a dermatologist about prescription options.</p>
            `;
        } else if (score < 3.5) {
            return `
                <p><strong>Moderate Aggressiveness (2.5-3.4)</strong>: Your hair loss is showing notable progression. A proactive approach is recommended to effectively combat further loss and potentially regrow hair.</p>
                <p>Recommended approach: Consider a combination of treatments under professional guidance, possibly including prescription medications like finasteride (consult a doctor).</p>
            `;
        } else if (score < 4.5) {
            return `
                <p><strong>High Aggressiveness (3.5-4.4)</strong>: Your hair loss is progressing at a significant rate. Prompt and comprehensive treatment is highly recommended.</p>
                <p>Recommended approach: Consider a multi-faceted treatment plan with a hair loss specialist, potentially including prescription medications, professional-grade topical treatments, and possibly exploring advanced options.</p>
            `;
        } else {
            return `
                <p><strong>Very High Aggressiveness (4.5-5)</strong>: Your hair loss is progressing rapidly and aggressively. Immediate and comprehensive intervention is strongly recommended.</p>
                <p>Recommended approach: Consult with a dermatologist or hair loss specialist as soon as possible for a comprehensive treatment plan that may include multiple approaches, including prescription medications and consideration of procedural interventions if appropriate.</p>
            `;
        }
    }
}); 