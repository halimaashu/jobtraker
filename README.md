###answers
### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
###answer:  the difference between getElementById getElementsByClassName, and querySelector / querySelectorAll is when we use getElementById getElementsByClassName its return htmlCollection and when we used
querySelector / querySelectorAll its returns nodeList.


### 2. How do you create and insert a new element into the DOM?
##answer:  I can create a element in dom using const div= document.createElement("div"); and i can insert a element in dom using const body= div.appendChild(div);


### 3. What is Event Bubbling? And how does it work?

###answer:  The dom bubbling is to bubble in dom element suppose you addEventListener in  a container and in this container has many children  it works children to parent so it is event Delegation and event bubbling  works flow.

### 4. What is Event Delegation in JavaScript? Why is it useful?

###answer: Event Delegation mens in a container  addEventListener control all container .it save our timer and cods and when we addEventListener for all children element it slow our website.So as a smart developer and a clean and fast code Event Delegation useful and importent .



### 5. What is the difference between preventDefault() and stopPropagation() methods?
###answer:  the difference between preventDefault() and stopPropagation() methods is:
preventDefault():


and stopPropagation() :When we add event delegation in our website sometimes we need the  event bubbling  than time we use the methods stopPropagation().
