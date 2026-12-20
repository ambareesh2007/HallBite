const weeklyMenu = {

    Monday: {
        Breakfast: "Idli, Sambar, Coconut Chutney",
        Lunch: "Rice, Dal, Vegetable Curry, Curd",
        Snacks: "Banana and Tea",
        Dinner: "Chapati, Paneer Curry"
    },

    Tuesday: {
        Breakfast: "Dosa, Sambar, Chutney",
        Lunch: "Rice, Sambar, Beans Thoran, Curd",
        Snacks: "Puff and Tea",
        Dinner: "Vegetable Pulao, Raita"
    },

    Wednesday: {
        Breakfast: "Poori, Potato Masala",
        Lunch: "Rice, Rajma, Salad, Curd",
        Snacks: "Samosa and Tea",
        Dinner: "Chapati, Mixed Vegetable Curry"
    },

    Thursday: {
        Breakfast: "Upma, Banana",
        Lunch: "Rice, Dal, Cabbage Thoran, Curd",
        Snacks: "Sandwich and Tea",
        Dinner: "Fried Rice, Gobi Manchurian"
    },

    Friday: {
        Breakfast: "Pongal, Sambar",
        Lunch: "Rice, Vegetable Curry, Curd",
        Snacks: "Biscuits and Tea",
        Dinner: "Chapati, Chana Masala"
    },

    Saturday: {
        Breakfast: "Appam, Vegetable Stew",
        Lunch: "Rice, Dal, Mixed Vegetables",
        Snacks: "Pazham Pori and Tea",
        Dinner: "Masala Dosa, Chutney"
    },

    Sunday: {
        Breakfast: "Bread, Omelette, Milk",
        Lunch: "Special Veg Biryani, Raita",
        Snacks: "Cake and Juice",
        Dinner: "Rice, Dal, Vegetable Curry"
    }

};
const searchInput=document.getElementById("menu-search-input")
const searchResults=document.getElementById("search-results")

searchInput.addEventListener("input",function() {
    const searchText=searchInput.value.toLowerCase().trim();
    searchResults.innerHTML="";
    if (searchText===""){
        return;
    }
    for (const day in weeklyMenu){
        const meals=weeklyMenu[day];
        for (const meal in meals){
            const dishes=meals[meal];
            if (dishes.toLowerCase().includes(searchText)){
                const resultCard=document.createElement("div");
                resultCard.classList.add("search-result-card");
                resultCard.innerHTML=
                `<h4>${meal}-${day}</h4><p>${dishes}</p>`;
                searchResults.appendChild(resultCard);

            }
        }
    }
    if (searchResults.innerHTML===""){
        searchResults.textContent="No matching dishes found.";    }
})
const dayButtons = document.querySelectorAll(".day-btn")
const weeklyMeals=document.getElementById("weekly-meals")
const selectedDay=document.getElementById("selected-day")
dayButtons.forEach(function(button) {
    button.addEventListener("click",function() {
        const day = button.dataset.day;
        selectedDay.textContent=day+"'s Menu"
        weeklyMeals.innerHTML="";
        dayButtons.forEach(function(btn) {
            btn.classList.remove("active");

        });
    button.classList.add("active");
    const meals=weeklyMenu[day];
    
    for (const meal in meals) {
        const mealCard=document.createElement("div")
        mealCard.classList.add("meal-card");

        const heading=document.createElement("h4");
        heading.textContent=meal;
        const dishes=document.createElement("p");
        dishes.textContent=meals[meal];
        mealCard.appendChild(heading);
        mealCard.appendChild(dishes);
        weeklyMeals.appendChild(mealCard);

    }
    });
});
const today=new Date();
const todayName=today.toLocaleDateString("en-IN",{
    weekday:"long"
});
document.getElementById("today-date").textContent=today.toDateString();
const todayMeals=document.getElementById("today-meals");
const mealsToday=weeklyMenu[todayName];
for (const meal in mealsToday){
    const mealCard=document.createElement("div");
    mealCard.classList.add("meal-card");
    const heading=document.createElement("h4");
    heading.textContent=meal;
    const dishes=document.createElement("p");
    dishes.textContent=mealsToday[meal];

    mealCard.appendChild(heading);
    mealCard.appendChild(dishes);

    todayMeals.appendChild(mealCard);
}
const dishSelect=document.getElementById("dish-select");
const dishRating=document.getElementById("dish-rating");
const submitRating=document.getElementById("submit-rating");
const ratingMessage=document.getElementById("rating-message");

let ratings=JSON.parse(localStorage.getItem("dishRatings"))||{};
submitRating.addEventListener("click",function() {
    const dish=dishSelect.value;
    const rating=Number(dishRating.value);

    if (dish===""||dishRating.value===""){
        ratingMessage.textContent="Please select a dish and a rating.";
        return;
    }
    if (!ratings[dish]){
        ratings[dish]=[];
    }
    ratings[dish].push(rating);
    localStorage.setItem("dishRatings",JSON.stringify(ratings));
    displayAverageRatings();
    ratingMessage.textContent="Your rating has been submitted";
    dishSelect.value="";
    dishRating.value="";
});
const ratingResults=document.getElementById("rating-results");
    function displayAverageRatings(){
        ratingResults.innerHTML="";
        for(const dish in ratings){
            const dishRatings=ratings[dish];
            const total=dishRatings.reduce(function(sum,rating){
                return sum+rating;
            },0);
            const avg=total/(dishRatings.length);
            const ratingCard=document.createElement("div");
            ratingCard.classList.add("rating-card");
            ratingCard.textContent=dish+" : "+avg.toFixed(1)+"/5";
            ratingResults.appendChild(ratingCard);
        }
    }
    const pollContainer=document.getElementById("poll-container");
    const foodPoll={
        question: "Which special dinner would you prefer?",
        options:["Veg Biryani","Masala Dosa","Paneer Butter Masala"]
    };
let votedOption=localStorage.getItem("foodPollVote");
let pollResults=JSON.parse(localStorage.getItem("foodPollResults"))||{
    "Veg Biryani":0,
    "Masala Dosa":0,
    "Paneer Butter Masala":0
}
function displaypoll(){
    pollContainer.innerHTML="";
    const question=document.createElement("h4");

    question.textContent=foodPoll.question;
    pollContainer.appendChild(question);
    foodPoll.options.forEach(function(option) {
        const voteButton=document.createElement("button");
        voteButton.textContent=option;
        voteButton.disabled=votedOption!==null;
        voteButton.addEventListener("click",function(){
            if (votedOption!==null){
                return;
            }
            pollResults[option]++;
            votedOption=option;
            localStorage.setItem(
                "foodPollResults",
                JSON.stringify(pollResults)
            );
            localStorage.setItem("foodPollVote",votedOption);
            displaypoll();
        });
       pollContainer.appendChild(voteButton);
    });
    const resultsHeading=document.createElement("h4");
    resultsHeading.textContent="Poll Results";
    pollContainer.appendChild(resultsHeading);
    const totalVotes=Object.values(pollResults).reduce(
        function(total,votes){
            return total+votes;

        },0
    );

    foodPoll.options.forEach(function(option){
        const percentage=totalVotes===0?0:(pollResults[option]/totalVotes)*100;
        const result=document.createElement("p");
        result.textContent=option+":"+pollResults[option]+"votes ("+percentage.toFixed(1)+"%)";
        pollContainer.appendChild(result);
        
    });
    if (votedOption!==null){
        const message=document.createElement("p");
        message.textContent="You have already voted in this poll.";
        pollContainer.appendChild(message);
    }
}
displaypoll();
const feedbackCategory=document.getElementById("feedback-category");
const feedbackInput=document.getElementById("feedback-message");
const submitFeedback=document.getElementById("submit-feedback");
const feedbackStatus=document.getElementById("feedback-message-status");

let feedbackEntries=JSON.parse(localStorage.getItem("feedbackEntries"))||[];
submitFeedback.addEventListener("click",function(){
    const category=feedbackCategory.value;
    const message=feedbackInput.value.trim();
    if(category===""||message===""){
        feedbackStatus.textContent="Please select a category and enter your feedback.";
        return;
    }
    const newFeedback={
        category:category,
        message:message,
        status:"Pending"
    };
    feedbackEntries.push(newFeedback);
    localStorage.setItem(
       "feedbackEntries",
       JSON.stringify(feedbackEntries)
    );
    feedbackStatus.textContent="Your feedback has been submitted.";
    feedbackCategory.value="";
    feedbackInput.value="";
});

const tabButtons=document.querySelectorAll(".tab-btn");
const tabSections=document.querySelectorAll(".section");



tabButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const selectedTab=button.dataset.tab;

        tabSections.forEach(function(section){
            section.classList.remove("active");
        });

        tabButtons.forEach(function(btn){
            btn.classList.remove("active");
        });

        document.getElementById(selectedTab).classList.add("active");
        if (selectedTab==="home"){
            document.getElementById("today-menu").classList.add("active");
        }
        button.classList.add("active");
    });
})