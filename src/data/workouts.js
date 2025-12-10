export const workouts = [
    {
        id: '1',
        title: 'Full Body Crush',
        description: 'Target every muscle group with this intense circuit.',
        duration: 45,
        difficulty: 'Intermediate',
        image: 'mock_image_url', // In real app, use require or network images
        exercises: [
            {
                id: 'e1',
                name: 'Jumping Jacks',
                sets: 1,
                reps: '60 sec',
                duration: 60,
                type: 'timed',
                instructions: 'Start with feet together and hands by your sides. Jump up, spreading your feet and bringing your hands overhead.'
            },
            {
                id: 'e2',
                name: 'Push Ups',
                sets: 3,
                reps: '12',
                type: 'reps',
                instructions: 'Keep your body in a straight line. Lower your chest to the floor and push back up.'
            },
            {
                id: 'e3',
                name: 'Squats',
                sets: 3,
                reps: '15',
                type: 'reps',
                instructions: 'Keep back straight, lower your hips as if sitting in a chair. Knees should not go past toes.'
            },
            {
                id: 'e4',
                name: 'Plank',
                sets: 3,
                reps: '45 sec',
                duration: 45,
                type: 'timed',
                instructions: 'Hold your body in a straight line, supported by your forearms and toes.'
            },
            {
                id: 'e5',
                name: 'Lunges',
                sets: 3,
                reps: '12 each leg',
                type: 'reps',
                instructions: 'Step forward with one leg and lower your hips until both knees are bent at a 90-degree angle.'
            },
        ]
    },
    {
        id: '2',
        title: 'Chest Day',
        description: 'Build a bigger, stronger chest.',
        duration: 30,
        difficulty: 'Beginner',
        exercises: [
            { id: 'e21', name: 'Push Ups', sets: 3, reps: '10', type: 'reps' },
            { id: 'e22', name: 'Diamond Push Ups', sets: 3, reps: '8', type: 'reps' },
            { id: 'e23', name: 'Wide Push Ups', sets: 3, reps: '10', type: 'reps' },
        ]
    },
    {
        id: '3',
        title: 'Leg Day',
        description: 'Never skip leg day.',
        duration: 40,
        difficulty: 'Advanced',
        exercises: [
            { id: 'e31', name: 'Squats', sets: 4, reps: '20', type: 'reps' },
            { id: 'e32', name: 'Lunges', sets: 3, reps: '15 each', type: 'reps' },
            { id: 'e33', name: 'Calf Raises', sets: 4, reps: '20', type: 'reps' },
            { id: 'e34', name: 'Wall Sit', sets: 3, reps: '60 sec', duration: 60, type: 'timed' },
        ]
    },
];
