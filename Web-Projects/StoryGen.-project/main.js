const storyOutput = document.getElementById('storyOutput');
const nameInput = document.getElementById('nameInput');
const genreSelect = document.getElementById('genreSelect');
const toneSelect = document.getElementById('toneSelect');
const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');

function getStoryData( genre, tone ) {
    const storyData = {
        "adventure": {
            "funny": {
                "starts": [
                    "In a small village, where nothing ever happened, [DEFAULT_NAME] .",
                    "A hero with a terrible sense of humor,",
                    "A quest that seemed more like a joke than an adventure,"
                ],
                "middles": [
                    "led to a series of comical mishaps.",
                    "involved a talking frog and a lost sock.",
                    "unraveled a plot so ridiculous it could only happen here."
                ],
                "ends": [
                    "the hero laughed their way to victory.",
                    "the kingdom learned to embrace the absurdity of life.",
                    "the quest ended with everyone in stitches."    
            
                ]
            },
            "serious": {
                "starts": [
                    "Once upon a time, in a land far away,",
                    "In a kingdom ruled by a wise king,",
                    "In the heart of a dense forest,"
                ],
                "middles": [
                    "a brave knight set out on a quest to save the realm.",
                    "a mysterious stranger appeared with a dire warning.",
                    "a dragon threatened the peaceful village."
                ],
                "ends": [
                    "the knight triumphed and peace was restored.",
                    "the mystery was solved, revealing hidden treasures.",
                    "the villagers celebrated their hero's bravery."
                ]
            },
            "drama":{
                "starts": [
                    "In a kingdom torn by war,",
                    "A young hero faced impossible odds,",
                    "In a world where magic was forbidden,"
                ],
                "middles": [
                    "the hero discovered their true destiny.",
                    "a betrayal changed everything.",
                    "the hero\"s courage was tested like never before."
                ],
                "ends": [
                    "the hero emerged victorious, but at a great cost.",
                    "the kingdom was forever changed by the hero\"s actions.",
                    "the hero found peace after a long and arduous journey."
                ]
            },
            "romance": {
                "starts": [
                    "In a bustling city,",
                    "A chance encounter changed everything,",
                    "In a world where love was forbidden,"
                ],
                "middles": [
                    "two souls found each other against all odds.",
                    "a secret romance blossomed in the shadows.",
                    "the power of love overcame all obstacles."
                ],
                "ends": [
                    "the lovers united, defying all expectations.",
                    "their love story became legendary.",
                    "they lived happily ever after, against all odds."
                ]
            }
        },
        "mystery": {
            "funny": {
                "starts": [
                    "In a small town, where nothing ever happened,",
                    "A detective with a knack for the absurd,",
                    "A case that seemed too ridiculous to be true,"
                ],
                "middles": [
                    "led to a series of hilarious misunderstandings.",
                    "involved a talking cat and a missing donut.",
                    "unraveled a plot so bizarre it could only happen in this town."
                ],
                "ends": [
                    "the detective solved the case with a laugh.",
                    "the town learned to never take life too seriously.",
                    "the mystery ended with everyone in stitches."
                ]
            },
            "serious": {
                "starts": [
                    "In a dark alley,",
                    "A detective haunted by the past,",
                    "A case that shook the city to its core,"
                ],
                "middles": [
                    "uncovered secrets that were meant to stay buried.",
                    "faced a criminal mastermind who always stayed one step ahead.",
                    "revealed a conspiracy that reached the highest levels of power."
                ],
                "ends": [
                    "the truth was finally revealed, but at a great cost.",
                    "justice was served, but the scars remained.",
                    "the detective found closure, but the city would never be the same."
                ]
            },
            "drama": {
                "starts": [
                    "In a mansion filled with secrets,",
                    "A detective with a troubled past,",
                    "A case that would change everything,"
                ],
                "middles": [
                    "unraveled a web of lies and deceit.",
                    "faced a personal crisis that threatened their career.",
                    "discovered a truth that would haunt them forever."
                ],
                "ends": [
                    "the detective found redemption in the end.",
                    "the case was solved, but at a personal cost.",
                    "the truth set them free, but left scars that would never heal."
                ]
            },
            "romance": {
                "starts": [
                    "In a city where love was a dangerous game,",
                    "A detective fell for the prime suspect,",
                    "A case that blurred the lines between love and crime,"
                ],
                "middles": [
                    "led to a whirlwind romance filled with danger.",
                    "uncovered secrets that threatened their relationship.",
                    "revealed a love story that was as twisted as the case itself."
                ],
                "ends": [
                    "the lovers found a way to be together against all odds.",
                    "their love story became legendary in the city.",
                    "they solved the case and lived happily ever after."
                ]
            }
        },
        "fantasy": {
            "funny": {
                "starts": [
                    "In a magical land where everything was upside down,",
                    "A wizard with a terrible sense of humor,",
                    "A quest that seemed more like a joke than an adventure,"
                ],
                "middles": [
                    "led to a series of comical mishaps.",
                    "involved a talking frog and a lost sock.",
                    "unraveled a plot so ridiculous it could only happen here."
                ],
                "ends": [
                    "the hero laughed their way to victory.",
                    "the kingdom learned to embrace the absurdity of life.",
                    "the quest ended with everyone in stitches."
                ]
            },
            "serious": {
                "starts": [
                    "In a realm where magic was fading,",
                    "A hero destined to save the world,",
                    "A prophecy that foretold of darkness and light,"
                ],
                "middles": [
                    "the hero embarked on a perilous journey.",
                    "faced trials that tested their very soul.",
                    "discovered the true meaning of sacrifice."
                ],
                "ends": [
                    "the hero triumphed, restoring balance to the realm.",
                    "the darkness was vanquished, but at a great cost.",
                    "the hero found peace in a world forever changed."
                ]
            },
            "drama": {
                "starts": [
                    "In a kingdom torn by war,",
                    "A hero with a tragic past,",
                    "A quest that would change the fate of the world,"
                ],
                "middles": [
                    "the hero faced impossible odds.",
                    "betrayal shattered their trust.",
                    "the hero\"s courage was tested like never before."
                ],
                "ends": [
                    "the hero emerged victorious, but at a great cost.",
                    "the kingdom was forever changed by the hero\"s actions.",
                    "the hero found redemption in the end."
                ]
            },
            "romance": {
                "starts": [
                    "In a magical kingdom, where love was forbidden,",
                    "A chance encounter between two souls,",
                    "A love story that defied all odds,"
                ],
                "middles": [
                    "led to a whirlwind romance filled with danger.",
                    "uncovered secrets that threatened their relationship.",
                    "revealed a love story that was as magical as it was tragic."
                ],
                "ends": [
                    "the lovers found a way to be together against all odds.",
                    "their love story became legendary in the kingdom.",
                    "they lived happily ever after, against all expectations."
                ]
            }
        },
        "sci-fi": {
            "funny": {
                "starts": [
                    "In a future where robots ruled the world,",
                    "A space traveler with a knack for the absurd,",
                    "A mission that seemed too ridiculous to be true,"
                ],
                "middles": [
                    "led to a series of hilarious misunderstandings.",
                    "involved a talking alien and a lost spaceship.",
                    "unraveled a plot so bizarre it could only happen in space."
                ],
                "ends": [
                    "the traveler solved the case with a laugh.",
                    "the universe learned to never take life too seriously.",
                    "the mission ended with everyone in stitches."
                ]
            },
            "serious": {
                "starts": [
                    "In a dystopian future,",
                    "A scientist haunted by the past,",
                    "A case that shook the galaxy to its core,"
                ],
                "middles": [
                    "uncovered secrets that were meant to stay buried.",
                    "faced a criminal mastermind who always stayed one step ahead.",
                    "revealed a conspiracy that reached the highest levels of power."
                ],
                "ends": [
                    "the truth was finally revealed, but at a great cost.",
                    "justice was served, but the scars remained.",
                    "the scientist found closure, but the galaxy would never be the same."
                ]
            },
            "drama": {
                "starts": [
                    "In a spaceship filled with secrets,",
                    "A pilot with a troubled past,",
                    "A mission that would change everything,"
                ],
                "middles": [
                    "unraveled a web of lies and deceit.",
                    "faced a personal crisis that threatened their career.",
                    "discovered a truth that would haunt them forever."
                ],
                "ends": [
                    "the pilot found redemption in the end.",
                    "the mission was completed, but at a personal cost.",
                    "the truth set them free, but left scars that would never heal."
                ]
            },
            "romance": {
                "starts": [
                    "In a galaxy where love was a dangerous game,",
                    "A pilot fell for the prime suspect,",
                    "A mission that blurred the lines between love and duty,"
                ],
                "middles": [
                    "led to a whirlwind romance filled with danger.",
                    "uncovered secrets that threatened their relationship.",
                    "revealed a love story that was as twisted as the mission itself."
                ],
                "ends": [
                    "the lovers found a way to be together against all odds.",
                    "their love story became legendary in the galaxy.",
                    "they solved the case and lived happily ever after."
                ]
            }
        }
    };

    return storyData[genre][tone];
}

function generateStory() {
    const genre = genreSelect.value;
    const tone = toneSelect.value;
    const nameInput = document.getElementById('nameInput');
    const storyData = getStoryData( genre, tone);
    console.log(storyData);
    console.log(storyData.starts);

    //pick a random start, middle, and end from the selected genre and tone
    let start_index = Math.floor(Math.random() * (storyData.starts.length));
    let middle_index = Math.floor(Math.random() * (storyData.middles.length));
    let end_index = Math.floor(Math.random() * (storyData.ends.length));
    
    let storyText = storyData.starts[start_index] + ' '; 
    storyText += storyData.middles[middle_index] + ' ';
    storyText += storyData.ends[end_index] + ' ';

    // replace the placeholder with the name input
    storyText = storyText.replace('[DEFAULT_NAME]', nameInput.value.trim() || 'Sir Benedict');
    storyText = storyText.replace('{Sir benedict}', nameInput);
    storyOutput.textContent = storyText;
}

function resetApp() {
    nameInput.value = '';
    genreSelect.value = 'adventure';
    toneSelect.value = 'serious';
    storyOutput.textContent = '';
}

generateButton.addEventListener('click', generateStory);
resetButton.addEventListener('click', resetApp);    