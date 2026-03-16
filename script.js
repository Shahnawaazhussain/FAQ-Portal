class QAItem{

    constructor(question, answer){
        this.question = question;
        this.answer = answer;
        this.element = null;
    }

    toggle(){
        this.element.classList.toggle("active");

        const icon = this.element.querySelector(".icon");

        if(this.element.classList.contains("active")){
            icon.textContent = "-";
        }else{
            icon.textContent = "+";
        }
    }

    render(){

        const container = document.createElement("div");
        container.className = "qa-item";

        container.innerHTML = `
            <div class="question">
                <span>${this.question}</span>
                <span class="icon">+</span>
            </div>
            <div class="answer">
                ${this.answer}
            </div>
        `;

        const questionElement = container.querySelector(".question");

        questionElement.addEventListener("click", () => {
            this.toggle();
        });

        this.element = container;

        return container;
    }
}

const qaList = [
    new QAItem(
        "What is JavaScript?",
        "JavaScript is a programming language used to make web pages interactive."
    ),

    new QAItem(
        "What is Object Oriented Programming?",
        "OOP is a programming paradigm that organizes code into objects and classes."
    ),

    new QAItem(
        "What is DOM?",
        "DOM stands for Document Object Model. It represents the structure of HTML documents."
    )
];

const container = document.getElementById("qa-container");

qaList.forEach(item=>{
    container.appendChild(item.render());
});