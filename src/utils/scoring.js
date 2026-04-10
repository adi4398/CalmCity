// Fake Smart Logic (Easy to implement)

export const calculateScores = () => {
    // Randomize scores for demo purposes, but keep them realistic
    const crowd = Math.floor(Math.random() * 3) + 1; // 1 to 3
    const noise = Math.floor(Math.random() * 3) + 1;
    const turns = Math.floor(Math.random() * 4) + 1;
    const calmDistance = Math.floor(Math.random() * 5) + 3; // 3 to 7 km
    
    const calmScore = crowd + noise + turns + calmDistance;
    
    const parkingDistance = Math.floor(Math.random() * 3) + 1;
    const availability = Math.floor(Math.random() * 5) + 1; // Lower availability adds to score? 
    // Wait, the pitch says: Parking Score = Distance + Availability
    // Let's assume higher score means "Better/Smarter". So we inverse distance and noise.
    
    // Reformulating for a 0-100% "Smart Combo Score":
    // If it's a percentage, 100% is perfect.
    
    const calmPercentage = Math.floor(70 + Math.random() * 25); // 70-95%
    const parkingPercentage = Math.floor(60 + Math.random() * 35); // 60-95%
    
    const totalSmartScore = Math.floor((calmPercentage + parkingPercentage) / 2);

    return {
        calmScore: calmPercentage,
        parkingScore: parkingPercentage,
        totalSmartScore
    };
}
