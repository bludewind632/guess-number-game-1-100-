//获取界面元素
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const newGameBtn =document.getElementById('newGameBtn');
const hint =document.getElementById('hint');
const attemptsDisplay = document.getElementById('attempts');

//游戏所需变量
let secretNumber; //储存答案数字
let attempts;     //已猜次数

//初始化游戏(开始新游戏时调用)
function initGame(){
    //随机生成一个1~100的整数
    secretNumber =Math.floor(Math.random()*100) + 1;
    attempts = 0;
    //清空提示和输入框
    hint.textContent ='新游戏开始！输入你的猜测：';
    attemptsDisplay.textContent ='已猜次数:0';
    guessInput.value ='';
    //确保输入框和按钮可用
    guessInput.disabled = false;
    guessBtn.disabled = false;
    guessInput.focus();//让输入框获得焦点，方便直接输入
    console.log('答案数字(调试用):',secretNumber);//方便测试使用
}
//处理猜测的函数
function handleGuess(){
    //获取输入值，并转换为整数
    let guess = parseInt(guessInput.value,10);

    //验证输入是否合法
    if(isNaN(guess) || guess < 1 || guess > 100){
        hint.textContent = '输入无效,请输入一个1~100之间的有效数字!';
        guessInput.value = '';//清空输入框
        guessInput.focus();
        return;
    }

    //增加尝试次数
    attempts++;
    attemptsDisplay.textContent = `已猜次数:${attempts}`;
    
    //比较猜测数字和答案数字
    if(guess === secretNumber) {
        hint.textContent = '🎇🎇🎇恭喜你！猜对了！';
        //游戏结束
        guessInput.disabled = true;
        guessBtn.disabled = true;
    }
    else if(guess > secretNumber){
        hint.textContent = '猜大了';
        guessInput.value = '';//清空输入框
        guessInput.focus();
    }
    else{
        hint.textContent = '猜小了';
        guessInput.value = '';//清空输入框
        guessInput.focus();
    }
}
//给按钮绑定事件
guessBtn.addEventListener('click',handleGuess);
newGameBtn.addEventListener('click',initGame);

//按回车键也可触发猜测
guessInput.addEventListener('keypress',function(event){
    if(event.key === 'Enter'){
        handleGuess();
    }
});
//页面加载时开始一个新的游戏
initGame();
        //</script>