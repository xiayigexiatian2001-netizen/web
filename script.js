// 云盘数据
const cloudDrives = [
    // {
    //     id: 1,
    //     name: "百度网盘",
    //     logo: "https://rentuibang.app/_next/image?url=%2F%E7%99%BE%E5%BA%A6%E7%BD%91%E7%9B%98.png&w=1920&q=75",
    //     url: "https://www.douyin.com/"
    // },
    // {
    //     id: 2,
    //     name: "夸克网盘",
    //     logo: "https://rentuibang.app/_next/image?url=%2F%E5%A4%B8%E5%85%8B%E7%BD%91%E7%9B%98.png&w=1920&q=75",
    //     url: "https://www.douyin.com/"
    // },
    {
        id: 3,
        name: "迅雷网盘",
        logo: "https://rentuibang.app/_next/image?url=%2F%E8%BF%85%E9%9B%B7.png&w=1920&q=75",
        url: "https://www.douyin.com/"
    },
    // {
    //     id: 4,
    //     name: "UC网盘",
    //     logo: "https://rentuibang.app/_next/image?url=%2FUC%E7%BD%91%E7%9B%98.png&w=1920&q=75",
    //     url: "https://www.douyin.com/"
    // },
    // {
    //     id: 5,
    //     name: "悟空网盘",
    //     logo: "https://rtboss.bd.cn/up/img/0/20240124174525pPxlIgLqs1.jpg",
    //     url: "https://www.douyin.com/"
    // },
    // {
    //     id: 6,
    //     name: "移动网盘",
    //     logo: "https://rtboss.bd.cn/up/img/1030/202510091501118nPX2cLqcK.jpg",
    //     url: "https://www.douyin.com/"
    // },
    // {
    //     id: 7,
    //     name: "联通网盘",
    //     logo: "https://rtboss.bd.cn/up/img/1034/20251016145047nOS2O9ErIA.jpg",
    //     url: "https://www.douyin.com/"
    // }
];

// 获取DOM元素
const drivesContainer = document.getElementById('drivesContainer');
const feedbackInput = document.getElementById('feedbackInput');
const submitButton = document.getElementById('submitFeedback');
const feedbackMessage = document.getElementById('feedbackMessage');

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    renderCloudDrives();
    setupFeedbackForm();
});

// 渲染云盘列表
function renderCloudDrives() {
    // 固定前三个云盘（百度网盘、夸克网盘、迅雷网盘）
    const fixedDrives = [cloudDrives[0], cloudDrives[1], cloudDrives[2]];
    
    // 获取剩余的云盘并随机排序
    const remainingDrives = [...cloudDrives.slice(3)];
    shuffleArray(remainingDrives);
    
    // 合并云盘列表
    const allDrives = [...fixedDrives, ...remainingDrives];
    
    // 随机选择百度网盘、夸克网盘或迅雷网盘添加失效标记
    const expiredDriveIndex = Math.floor(Math.random() * 3);
    
    // 获取当前日期
    const today = new Date();
    const dateString = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
    
    // 清空容器
    drivesContainer.innerHTML = '';
    
    // 渲染每个云盘卡片
    allDrives.forEach((drive, index) => {
        const driveCard = document.createElement('div');
        driveCard.className = 'drive-card';
        
        // 如果是被选中的失效云盘，添加expired属性
        let isExpired = false;
        if (index === expiredDriveIndex) {
            driveCard.classList.add('expired');
            isExpired = true;
        }
        
        // 设置点击事件
        driveCard.addEventListener('click', () => {
            if (isExpired) {
                // 失效云盘弹窗提示
                alert("该网盘已失效或过期，请选择其他网盘！");
            } else {
                // 正常跳转
                window.open(drive.url, '_blank');
            }
        });
        
        // 构建卡片内容
        driveCard.innerHTML = `
            <img src="${drive.logo}" alt="${drive.name} Logo" class="drive-logo">
            <div class="drive-info">
                <div class="drive-header">
                    <div class="drive-name">${drive.name}</div>
                    <div class="update-time">最近更新${dateString}</div>
                </div>
            </div>
        `;
        
        drivesContainer.appendChild(driveCard);
    });
}

// 数组随机排序函数（Fisher-Yates算法）
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// 设置反馈表单
function setupFeedbackForm() {
    submitButton.addEventListener('click', submitFeedback);
}

// 提交反馈
function submitFeedback() {
    const feedbackText = feedbackInput.value.trim();
    
    // 检查输入是否为空
    if (!feedbackText) {
        showFeedbackMessage('请输入反馈内容！', 'error');
        return;
    }
    
    // 检查提交次数限制（模拟实现）
    if (!canSubmitFeedback()) {
        showFeedbackMessage('您今天的提交次数已达上限（2次）！', 'error');
        return;
    }
    
    // 发送反馈请求（模拟）
    sendFeedback(feedbackText)
        .then(success => {
            if (success) {
                showFeedbackMessage('反馈提交成功！感谢您的意见。', 'success');
                feedbackInput.value = ''; // 清空输入框
                incrementSubmitCount(); // 增加提交次数
            } else {
                showFeedbackMessage('提交失败，请稍后再试。', 'error');
            }
        })
        .catch(error => {
            console.error('提交错误:', error);
            showFeedbackMessage('提交过程中发生错误，请稍后再试。', 'error');
        });
}

// 模拟发送反馈请求
function sendFeedback(text) {
    return new Promise((resolve) => {
        // 模拟网络请求延迟
        setTimeout(() => {
            // 这里应该发送实际的HTTP请求到 xiatian.icu/api/fk
            // 由于是演示，我们随机返回成功或失败
            const success = Math.random() > 0.2; // 80% 成功率
            resolve(success);
        }, 1000);
    });
}

// 显示反馈消息
function showFeedbackMessage(message, type) {
    feedbackMessage.textContent = message;
    feedbackMessage.className = `feedback-message ${type}`;
    
    // 3秒后自动隐藏消息
    setTimeout(() => {
        feedbackMessage.style.display = 'none';
    }, 3000);
}

// 检查是否可以提交反馈（基于IP的每日限制）
function canSubmitFeedback() {
    const today = new Date().toISOString().split('T')[0]; // 获取当前日期 YYYY-MM-DD
    const submitCount = localStorage.getItem(`feedback_submit_count_${today}`) || 0;
    return parseInt(submitCount) < 2;
}

// 增加提交次数
function incrementSubmitCount() {
    const today = new Date().toISOString().split('T')[0];
    const submitCount = localStorage.getItem(`feedback_submit_count_${today}`) || 0;
    localStorage.setItem(`feedback_submit_count_${today}`, parseInt(submitCount) + 1);
}