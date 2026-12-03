class Aminal{
    eat()
    {
        console.log('eating')
    }
}

class dog extends Aminal{
    bark()
    {
        console.log('dog is barking')
        console.log(this.eat)
    }
}

const x = new dog()
x.bark()
x.eat()