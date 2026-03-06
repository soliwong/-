// 招标代理费计算逻辑
// 根据国家发展改革委《招标代理服务收费管理暂行办法》（计价格[2002]1980号）

// 收费标准（差额定率累进法）
const feeRates = {
    construction: [
        { max: 100, rate: 0.010 },  // 100万以下，1.0%
        { max: 500, rate: 0.007 },  // 100-500万，0.7%
        { max: 1000, rate: 0.0055 }, // 500-1000万，0.55%
        { max: 5000, rate: 0.0035 }, // 1000-5000万，0.35%
        { max: 10000, rate: 0.002 }, // 5000万-1亿，0.2%
        { max: 100000, rate: 0.0005 }, // 1亿-10亿，0.05%
        { max: Infinity, rate: 0.0001 } // 10亿以上，0.01%
    ],
    goods: [
        { max: 100, rate: 0.015 },  // 100万以下，1.5%
        { max: 500, rate: 0.011 },  // 100-500万，1.1%
        { max: 1000, rate: 0.008 },  // 500-1000万，0.8%
        { max: 5000, rate: 0.005 },  // 1000-5000万，0.5%
        { max: 10000, rate: 0.0025 }, // 5000万-1亿，0.25%
        { max: 100000, rate: 0.0005 }, // 1亿-10亿，0.05%
        { max: Infinity, rate: 0.0001 } // 10亿以上，0.01%
    ],
    service: [
        { max: 100, rate: 0.015 },  // 100万以下，1.5%
        { max: 500, rate: 0.008 },  // 100-500万，0.8%
        { max: 1000, rate: 0.0045 }, // 500-1000万，0.45%
        { max: 5000, rate: 0.0025 }, // 1000-5000万，0.25%
        { max: 10000, rate: 0.001 },  // 5000万-1亿，0.1%
        { max: 100000, rate: 0.0005 }, // 1亿-10亿，0.05%
        { max: Infinity, rate: 0.0001 } // 10亿以上，0.01%
    ]
};

// 项目类型中文名称
const projectTypeNames = {
    construction: '工程',
    goods: '货物',
    service: '服务'
};

// 计算招标代理费
function calculateFee(projectType, bidAmount) {
    if (!projectType || !bidAmount || bidAmount <= 0) {
        return 0;
    }
    
    const rates = feeRates[projectType];
    let fee = 0;
    let previousMax = 0;
    
    for (const rate of rates) {
        if (bidAmount > previousMax) {
            const currentAmount = Math.min(bidAmount, rate.max) - previousMax;
            fee += currentAmount * rate.rate;
            previousMax = rate.max;
        } else {
            break;
        }
    }
    
    return fee;
}

// 验证表单
function validateForm() {
    let isValid = true;
    
    // 验证项目类型
    const projectType = document.getElementById('projectType').value;
    const projectTypeError = document.getElementById('projectTypeError');
    if (!projectType) {
        projectTypeError.textContent = '请选择项目类型';
        isValid = false;
    } else {
        projectTypeError.textContent = '';
    }
    
    // 验证中标金额
    const bidAmount = parseFloat(document.getElementById('bidAmount').value);
    const bidAmountError = document.getElementById('bidAmountError');
    if (isNaN(bidAmount) || bidAmount <= 0) {
        bidAmountError.textContent = '请输入有效的中标金额';
        isValid = false;
    } else {
        bidAmountError.textContent = '';
    }
    
    // 验证下浮率
    const discountRate = parseFloat(document.getElementById('discountRate').value);
    const discountRateError = document.getElementById('discountRateError');
    if (!isNaN(discountRate) && (discountRate < 0 || discountRate > 100)) {
        discountRateError.textContent = '下浮率必须在0-100之间';
        isValid = false;
    } else {
        discountRateError.textContent = '';
    }
    
    return isValid;
}

// 处理计算按钮点击
document.getElementById('calculateBtn').addEventListener('click', function() {
    if (validateForm()) {
        const projectType = document.getElementById('projectType').value;
        const bidAmount = parseFloat(document.getElementById('bidAmount').value);
        const discountRate = parseFloat(document.getElementById('discountRate').value) || 0;
        
        const fee = calculateFee(projectType, bidAmount);
        const finalFee = fee * (1 - discountRate / 100);
        
        // 显示结果
        document.getElementById('resultType').textContent = projectTypeNames[projectType];
        document.getElementById('resultAmount').textContent = bidAmount.toFixed(2);
        document.getElementById('resultFee').textContent = fee.toFixed(2);
        document.getElementById('resultDiscountRate').textContent = discountRate.toFixed(1);
        document.getElementById('resultFinalFee').textContent = finalFee.toFixed(2);
        document.getElementById('result').style.display = 'block';
    }
});