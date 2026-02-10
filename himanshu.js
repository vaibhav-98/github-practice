class Greet
{
    constructor(name)
    {
        this.name=name;
    }
    greetMorning()
    {
        console.log("Good Morning,",this.name)
    }
    greetAfternoon()
    {
        console.log("Good Afternoon,",this.name)
    }
    greetEvening()
    {
        console.log("Good Evening,",this.name)
    }
}
const g=new Greet("Vaibhav");
g.greetMorning()
g.greetAfternoon()
g.greetEvening()