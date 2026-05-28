const appContainer = document.getElementById('app-container');
const logoBtn = document.getElementById('logo-btn');
const loginNav = document.getElementById('login-nav');
const signupNav = document.getElementById('signup-nav');
const stateSelect = document.getElementById('state-select');

// Current User State (Mock Data)
let currentUser = {
    isLoggedIn: false,
    id: 'Guest',
    coupons: 0,
    mileage: 0,
    deliveryCount: 0,
    totalSpent: 0,
    reviewCount: 0,
    isPartner: false,
    referralCode: '',
    registeredReferral: '',
    commissions: []
};

const mockStates = {
    guest: {
        isLoggedIn: false,
        id: 'Guest',
        coupons: 0,
        mileage: 0,
        deliveryCount: 0,
        totalSpent: 0,
        reviewCount: 0,
        isPartner: false,
        registeredReferral: '',
        commissions: []
    },
    user_unqualified: {
        isLoggedIn: true,
        id: 'GlowLover_99',
        coupons: 3,
        mileage: 2500,
        deliveryCount: 1,
        totalSpent: 45000,
        reviewCount: 1,
        isPartner: false,
        registeredReferral: '',
        commissions: []
    },
    user_qualified: {
        isLoggedIn: true,
        id: 'BeautyQueen',
        coupons: 12,
        mileage: 15800,
        deliveryCount: 0,
        totalSpent: 125000,
        reviewCount: 5,
        isPartner: false,
        registeredReferral: 'GLOW_FRIEND_55',
        commissions: []
    },
    partner: {
        isLoggedIn: true,
        id: 'GlowPartner_Pro',
        coupons: 25,
        mileage: 85000,
        deliveryCount: 2,
        totalSpent: 350000,
        reviewCount: 12,
        isPartner: true,
        referralCode: 'GLOW_PRO_777',
        registeredReferral: '',
        commissions: [
            { purchaser: '이민수', level: 1, amount: 500 },
            { purchaser: '김지현', level: 2, amount: 200 },
            { purchaser: '박서준', level: 1, amount: 1200 },
            { purchaser: '최유진', level: 1, amount: 800 },
            { purchaser: '정우성', level: 2, amount: 300 }
        ]
    }
};

let referralFromMypage = false;

// State Switcher Logic
stateSelect.addEventListener('change', (e) => {
    currentUser = { ...mockStates[e.target.value] };
    updateHeader();
    navigate('home');
});

const updateHeader = () => {
    const nav = document.querySelector('.nav-auth');
    if (currentUser.isLoggedIn) {
        nav.innerHTML = `
            <a onclick="navigate('mypage')">마이페이지</a>
            <a onclick="logout()">로그아웃</a>
        `;
    } else {
        nav.innerHTML = `
            <a id="login-nav" onclick="navigate('login')">로그인</a>
            <a id="signup-nav" onclick="navigate('signup-agreement')">회원가입</a>
        `;
    }
};

window.logout = () => {
    stateSelect.value = 'guest';
    currentUser = { ...mockStates.guest };
    updateHeader();
    navigate('home');
};

const navigate = (view) => {
    window.scrollTo(0, 0);
    switch (view) {
        case 'home': renderHome(); break;
        case 'login': renderLogin(); break;
        case 'signup-agreement': renderSignupAgreement(); break;
        case 'kakao-login': renderKakaoLogin(); break;
        case 'kakao-agreement': renderKakaoAgreement(); break;
        case 'signup-form': renderSignupForm(); break;
        case 'referral': renderReferral(); break;
        case 'mypage': renderMyPage(); break;
        case 'partner-apply': renderPartnerApply(); break;
        case 'commission': renderCommissionDetail(); break;
        default: renderHome();
    }
};

logoBtn.addEventListener('click', () => navigate('home'));

function renderHome() {
    appContainer.innerHTML = `
        <div class="view home-view">
            <section class="hero">
                <div class="hero-content">
                    <h1>True Glow Inside</h1>
                    <p>Experience the premium skincare collection designed for your natural radiance.</p>
                </div>
            </section>
            <section class="products">
                <div class="product-card">
                    <img src="cosmetic_product_1_1778840786396.png" alt="Serum">
                    <h3>Premium Radiance Serum</h3>
                    <p>₩45,000</p>
                </div>
                <div class="product-card">
                    <img src="cosmetic_product_2_1778840803122.png" alt="Lipstick">
                    <h3>Gold Edition Lipstick Set</h3>
                    <p>₩89,000</p>
                </div>
                <div class="product-card">
                    <img src="cosmetic_product_1_1778840786396.png" alt="Moisturizer">
                    <h3>Velvet Touch Moisturizer</h3>
                    <p>₩38,000</p>
                </div>
            </section>
        </div>
    `;
}

function renderLogin() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <div class="logo" style="margin-bottom: 2rem;">GLOW</div>
                <div class="form-group">
                    <label>이메일</label>
                    <input type="email" placeholder="email@example.com">
                </div>
                <div class="form-group">
                    <label>비밀번호</label>
                    <input type="password" placeholder="••••••••">
                </div>
                <div class="auth-options">
                    <label style="display: flex; align-items: center; gap: 5px; cursor: pointer;">
                        <input type="checkbox"> 자동로그인
                    </label>
                    <a onclick="navigate('signup-agreement')" style="color: var(--primary); cursor: pointer; text-decoration: underline;">회원가입</a>
                </div>
                <button class="btn btn-primary" onclick="simulateLogin()">로그인</button>
                <div class="separator">또는</div>
                <button class="btn btn-kakao" onclick="navigate('kakao-login')">
                    <span style="font-weight: 900;">K</span> 카카오로 로그인
                </button>
            </div>
        </div>
    `;
}

function simulateLogin() {
    stateSelect.value = 'user_unqualified';
    currentUser = { ...mockStates.user_unqualified };
    updateHeader();
    navigate('home');
}

function renderSignupAgreement() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <h2>회원가입 동의</h2>
                <div class="agreement-list">
                    <div class="agreement-item">
                        <input type="checkbox" id="all-check">
                        <label for="all-check"><strong>전체 동의하기</strong></label>
                    </div>
                    <div class="agreement-item">
                        <input type="checkbox" class="req">
                        <label>[필수] 개인정보 수집 및 이용 동의</label>
                    </div>
                    <div class="agreement-item">
                        <input type="checkbox" class="req">
                        <label>[필수] 서비스 이용약관 동의</label>
                    </div>
                    <div class="agreement-item">
                        <input type="checkbox">
                        <label>[선택] 마케팅 정보 수신 동의</label>
                    </div>
                </div>
                <button class="btn btn-primary" onclick="navigate('signup-form')">다음 단계</button>
            </div>
        </div>
    `;
}

function renderKakaoLogin() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <h2>카카오 로그인</h2>
                <div class="kakao-placeholder">
                    <p>카카오 계정 로그인 화면 (빈 화면)</p>
                </div>
                <button class="btn btn-primary" onclick="navigate('kakao-agreement')">로그인 시뮬레이션</button>
                <button class="btn btn-secondary" onclick="navigate('login')" style="margin-top: 1rem;">취소</button>
            </div>
        </div>
    `;
}

function renderKakaoAgreement() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <h2>카카오 동의</h2>
                <div class="kakao-placeholder">
                    <p>카카오 개인정보/마케팅 동의 화면 (빈 화면)</p>
                </div>
                <button class="btn btn-primary" onclick="navigate('signup-form')">동의하고 계속하기</button>
            </div>
        </div>
    `;
}

function renderSignupForm() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <h2>정보 입력</h2>
                <div class="form-group">
                    <label>아이디</label>
                    <input type="text" placeholder="아이디 입력">
                </div>
                <div class="form-group">
                    <label>비밀번호</label>
                    <input type="password" placeholder="비밀번호 입력">
                </div>
                <div class="form-group">
                    <label>이메일 (선택)</label>
                    <input type="email" placeholder="email@example.com">
                </div>
                <div class="form-group">
                    <label>전화번호 인증 (필수)</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="tel" placeholder="01012345678" style="flex: 1;">
                        <button class="btn btn-primary" style="width: auto; padding: 0 1rem; font-size: 0.8rem;">인증요청</button>
                    </div>
                </div>
                <button class="btn btn-primary" onclick="navigate('referral')">가입 완료</button>
            </div>
        </div>
    `;
}

window.goToReferralPage = () => {
    referralFromMypage = true;
    navigate('referral');
};

window.handleReferralSkip = () => {
    if (referralFromMypage) {
        referralFromMypage = false;
        navigate('mypage');
    } else {
        finalizeSignup();
    }
};

function renderReferral() {
    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card">
                <h2>추천인 코드</h2>
                <p style="margin-bottom: 2rem; font-size: 0.9rem; color: #666;">추천인 코드를 입력하고 혜택을 받으세요!</p>
                <div class="form-group">
                    <input type="text" id="referral-input" placeholder="코드 입력">
                </div>
                <div class="referral-actions">
                    <button class="btn btn-secondary" onclick="handleReferralSkip()">${referralFromMypage ? '이전으로' : '건너뛰기'}</button>
                    <button class="btn btn-primary" onclick="checkReferral()">확인</button>
                </div>
            </div>
        </div>
    `;
}

function checkReferral() {
    const input = document.getElementById('referral-input').value.trim();
    if (input === 'GLOW123') {
        alert('코드가 확인되었습니다! 추천인 혜택이 적용됩니다.');
        currentUser.registeredReferral = input;
        
        const currentSelectedState = stateSelect.value;
        if (mockStates[currentSelectedState]) {
            mockStates[currentSelectedState].registeredReferral = input;
        }

        if (referralFromMypage) {
            referralFromMypage = false;
            navigate('mypage');
        } else {
            finalizeSignup();
        }
    } else if (input === '') {
        alert('코드를 입력하시거나 건너뛰기를 눌러주세요.');
    } else {
        alert('유효하지 않은 추천인 코드입니다. 다시 확인해주세요.');
    }
}

function finalizeSignup() {
    stateSelect.value = 'user_unqualified';
    currentUser = { ...mockStates.user_unqualified };
    updateHeader();
    navigate('home');
}

function renderMyPage() {
    appContainer.innerHTML = `
        <div class="view" style="padding: 5rem 10%;">
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3rem;">
                <div>
                    <h2 style="font-size: 2.5rem;">마이페이지</h2>
                    <p style="color: #888;">안녕하세요, <span style="color: var(--primary); font-weight: 600;">${currentUser.id}</span>님!</p>
                </div>
                ${currentUser.isPartner ? `
                    <div style="text-align: right;">
                        <span class="status-badge badge-success">GLOW PARTNER</span>
                    </div>
                ` : ''}
            </div>

            <!-- 1. 쿠폰 & 마일리지 (Row 1) -->
            <div style="margin-bottom: 1.5rem; display: flex; gap: 1rem;">
                <div class="mypage-card" style="flex: 1;">
                    <h4>보유 쿠폰</h4>
                    <div class="value">${currentUser.coupons}장</div>
                </div>
                <div class="mypage-card" style="flex: 1;">
                    <h4>가용 마일리지</h4>
                    <div class="value">${currentUser.mileage.toLocaleString()}P</div>
                </div>
            </div>

            <!-- 2. 배송 현황 (Row 2) -->
            <div class="mypage-card" style="margin-bottom: 1.5rem; text-align: left; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="margin-bottom: 0;">현재 배송 현황</h4>
                    <div class="value" style="margin-top: 5px;">상품 준비 중 외 ${currentUser.deliveryCount}건</div>
                </div>
                <button class="btn btn-secondary" style="width: auto; padding: 0.5rem 1rem;">주문내역 보기</button>
            </div>

            <!-- 3. 파트너/추천 (Row 3) -->
            <div style="margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem;">
                ${currentUser.isPartner ? `
                    <div class="mypage-card" style="background: var(--primary-light); cursor: default; display: flex; justify-content: space-between; align-items: center; text-align: left;">
                        <div>
                            <h4 style="margin-bottom: 0;">나의 추천인 코드 (추천)</h4>
                            <div class="value" style="letter-spacing: 2px; margin-top: 5px;">${currentUser.referralCode}</div>
                        </div>
                        <p style="font-size: 0.8rem; color: #888;">코드를 공유하여 수익을 창출하세요!</p>
                    </div>
                ` : `
                    <!-- 파트너 신청 배너 -->
                    <div class="partner-banner" style="margin-top: 0; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h3>GLOW 파트너 신청</h3>
                            <p>승급 시 마일리지 적립 혜택을 드립니다.</p>
                        </div>
                        <button class="btn btn-primary" style="width: auto; padding: 1rem 2rem;" onclick="navigate('partner-apply')">파트너 신청하기</button>
                    </div>
                    
                    <!-- 추천인 코드 카드 -->
                    <div class="mypage-card" style="text-align: left; display: flex; justify-content: space-between; align-items: center;">
                        ${currentUser.registeredReferral ? `
                            <div>
                                <h4 style="margin-bottom: 0.5rem; color: #888;">등록된 추천인</h4>
                                <div class="value" style="font-size: 1.5rem; color: var(--primary); font-weight: 700; display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                                    <span>🎉 ${currentUser.registeredReferral}</span>
                                    <span class="status-badge badge-success" style="font-size: 0.7rem; padding: 0.2rem 0.5rem; height: fit-content; margin-left: 10px;">혜택 적용 중</span>
                                </div>
                            </div>
                            <p style="font-size: 0.85rem; color: #666; margin: 0;">추천인 등록 완료로 추가 적립 혜택이 상시 제공되고 있습니다.</p>
                        ` : `
                            <div>
                                <h4 style="margin-bottom: 0.5rem; color: #888;">추천인 코드 등록</h4>
                                <p style="font-size: 0.9rem; color: #666; margin: 0;">등록된 추천인이 없습니다. 추천인 코드를 입력하고 특별 혜택을 받아보세요!</p>
                            </div>
                            <button class="btn btn-primary" style="width: auto; padding: 0.8rem 1.5rem;" onclick="goToReferralPage()">추천인 코드 등록하기</button>
                        `}
                    </div>
                `}
            </div>

            <!-- 4. 커미션 적립 현황 (Row 4 - Only for Partners) -->
            ${currentUser.isPartner ? `
                <div class="mypage-card" style="cursor: pointer; border: 2px solid var(--primary); text-align: left; display: flex; justify-content: space-between; align-items: center;" onclick="navigate('commission')">
                    <div>
                        <h4 style="margin-bottom: 0;">커미션 적립 현황</h4>
                        <div class="value" style="margin-top: 5px;">상세 내역 확인하기 ></div>
                    </div>
                    <p style="font-size: 0.8rem; color: #888;">이번 달 적립 내역</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderPartnerApply() {
    const spentMet = currentUser.totalSpent >= 100000;
    const reviewMet = currentUser.reviewCount >= 3;
    const isSuccess = spentMet && reviewMet;

    appContainer.innerHTML = `
        <div class="auth-wrapper view">
            <div class="auth-card" style="max-width: 600px;">
                <h2>파트너 승급 신청</h2>
                <div class="condition-card">
                    <h4 style="margin-bottom: 1rem;">승급 조건 확인</h4>
                    <div class="condition-item ${spentMet ? 'met' : 'not-met'}">
                        <span>누적 구매 금액 10만원 이상</span>
                        <span class="status-badge ${spentMet ? 'badge-success' : 'badge-fail'}">
                            ${spentMet ? '충족' : '미달'} (₩${currentUser.totalSpent.toLocaleString()}/100,000)
                        </span>
                    </div>
                    <div class="condition-item ${reviewMet ? 'met' : 'not-met'}">
                        <span>작성 리뷰 3개 이상</span>
                        <span class="status-badge ${reviewMet ? 'badge-success' : 'badge-fail'}">
                            ${reviewMet ? '충족' : '미달'} (${currentUser.reviewCount}/3)
                        </span>
                    </div>
                </div>
                ${isSuccess ? `
                    <div class="success-content">
                        <h3 style="color: #27ae60; margin-bottom: 1.5rem;">🎉 축하합니다! 승급 대상입니다.</h3>
                        <div class="benefit-list">
                            <div class="benefit-item"><strong>매월 VIP 쿠폰팩</strong></div>
                            <div class="benefit-item"><strong>추천인 구매 5% 적립</strong></div>
                            <div class="benefit-item"><strong>네트워크 리워드 2%</strong></div>
                            <div class="benefit-item"><strong>파트너 전용 대시보드</strong></div>
                        </div>
                        <button class="btn btn-primary" onclick="completePartnerUpgrade()">파트너 승급 완료</button>
                    </div>
                ` : `
                    <div class="fail-content">
                        <h3 style="color: #e74c3c; margin-bottom: 1.5rem;">조건이 충족되지 않았습니다.</h3>
                        <button class="btn btn-primary" onclick="navigate('mypage')">마이페이지로 돌아가기</button>
                    </div>
                `}
            </div>
        </div>
    `;
}

function completePartnerUpgrade() {
    stateSelect.value = 'partner';
    currentUser = { ...mockStates.partner };
    alert('GLOW 파트너 승급이 완료되었습니다!');
    navigate('mypage');
}

function renderCommissionDetail() {
    const totalCommission = currentUser.commissions.reduce((acc, curr) => acc + curr.amount, 0);
    
    appContainer.innerHTML = `
        <div class="view" style="padding: 5rem 10%;">
            <div style="margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;">
                <button class="btn btn-secondary" style="width: auto; padding: 0.5rem 1rem;" onclick="navigate('mypage')">< 뒤로가기</button>
                <h2>커미션 적립 상세</h2>
            </div>
            
            <div class="commission-container">
                <div class="commission-left">
                    <div class="month-selector">
                        <span><</span>
                        <span>2026년 05월</span>
                        <span>></span>
                    </div>
                    
                    <table class="comm-table">
                        <thead>
                            <tr>
                                <th>구매자</th>
                                <th>단계</th>
                                <th>적립 마일리지</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${currentUser.commissions.map(c => `
                                <tr>
                                    <td>${c.purchaser}</td>
                                    <td>${c.level}단계</td>
                                    <td style="font-weight: 600; color: var(--primary);">+${c.amount.toLocaleString()}P</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="commission-right">
                    <h4 style="color: #888; margin-bottom: 1rem;">이번 달 총 마일리지</h4>
                    <div class="total-box">
                        <p style="font-size: 0.9rem; color: #888;">누적 합계</p>
                        <h2>${totalCommission.toLocaleString()}P</h2>
                    </div>
                    <p style="font-size: 0.8rem; color: #aaa; margin-top: 2rem; text-align: center;">
                        * 커미션은 매월 1일 정산되어<br>가용 마일리지로 전환됩니다.
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Initial render
updateHeader();
renderHome();
window.navigate = navigate;
