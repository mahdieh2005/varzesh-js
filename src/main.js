import './style.css'


const box = document.getElementById('box');

const text = [
  {name:'پرداخت موفق و ثبت درخواست برنامه', title:'درخواست شما ثبت شده و اطلاعات برای مربی ارسال شده است', rank:'۱'},
  {name:'تاييد مربى', title:'منتظر تاييد و شروع طراحى برنامه برنامه توسط مربى هستیم', rank:'۲'},
  {name:'طراحى برنامه', title:'مربى در حال طراحى برنامه شما است وطى روز هاى آينده برايتان ارسال ميكند', rank:'۳'},
  {name:'دانلود برنامه', title:'همين الان ميتونين برنامه خودتون رو دانلود كنين', rank:'۴'},
];


const currentStep = 1; 

const textCarde = (item, index) => {
  let content = "";
  let colorClass = "";
  let bgClass = "";

  if (index < currentStep) {

    content = "✔";
    colorClass = "text-white";
    bgClass = "bg-green-600";
  } else if (index === currentStep) {
 
  content = `
      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 6v6l4 2"></path>
      </svg>
    `;
    colorClass = "text-white";
    bgClass = "bg-orange-200";
  } else {
    content = item.rank;
    colorClass = "text-gray-400";
    bgClass = "bg-gray-200";
  }

  return `
    <div class="grid text-right max-w-full overflow-hidden break-words items-start gap-2 p-[18px] ">
      <h3 class="text-[1rem] font-semibold text-gray-700 flex justify-end items-center">
        <span>${item.name}</span>
        <span class="${colorClass} ${bgClass} w-6 h-6 flex justify-center items-center rounded-full font-extralight relative left-4 text-lg">
          ${content}
        </span>
      </h3>
      <p class="text-sm font-normal w-72 text-gray-600 right-1 flex items-start pr-6 gap-2 ">
        <span>${item.title}</span>
      </p>
    </div>
  `;
};

box.innerHTML = text.map(textCarde).join('');


document.querySelectorAll('.accordion-wrapper').forEach(wrapper => {
  const header = wrapper.querySelector('.accordion-header');
  const content = wrapper.querySelector('.accordion-content');
  const icon = wrapper.querySelector('.accordion-icon');

  header.addEventListener('click', () => {
    const isOpen = wrapper.style.height !== '55px';

    if (isOpen) {
      content.style.opacity = '0';
      wrapper.style.height = '55px';
      icon.style.transform = 'rotate(0deg)';
    } else {
      const contentHeight = content.scrollHeight;
      const headerHeight = header.offsetHeight;

      wrapper.style.height = headerHeight + contentHeight + 'px';
      content.style.opacity = '1';
      icon.style.transform = 'rotate(180deg)';
    }
  });
});
