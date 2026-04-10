import { useState } from 'react'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [expandedItems, setExpandedItems] = useState({})
  const [showPortfolio, setShowPortfolio] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [showHero, setShowHero] = useState(true) // 控制是否显示Hero页面

  const handleItemClick = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const isExpanded = (index) => !!expandedItems[index]

  // 关闭弹窗时恢复页面滚动
  const closeModal = () => {
    setShowPortfolio(false)
    setShowResume(false)
    document.body.style.overflow = 'auto'
  }

  // 打开弹窗时禁止页面滚动
  const openModal = (modalType) => {
    if (modalType === 'portfolio') {
      setShowPortfolio(true)
    } else if (modalType === 'resume') {
      setShowResume(true)
    }
    document.body.style.overflow = 'hidden'
  }

  // 进入网站主内容
  const enterSite = () => {
    setShowHero(false)
  }

  // 通用Modal组件
  const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>✕</button>
          {children}
        </div>
      </div>
    )
  }

  // Hero Section组件 - 网站入口页面
  const HeroSection = () => {
    return (
      <section className="hero-section">

        <div className="hero-content">
          <div className="hero-logo"><strong>Skylar's Space</strong></div>
          <h1 className="hero-title">Welcome to My World</h1>
          <button className="hero-button" onClick={enterSite}>
            Begin Journey
          </button>
        </div>
      </section>
    )
  }

  // 如果显示Hero页面，只显示Hero
  if (showHero) {
    return (
      <div className="app">
        <HeroSection />
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="page home-page">
            <div className="container">
              <div className="profile">
                <div className="intro">
                  <h1>Hi~我是桃柚子</h1>
                  <p className="tagline">心理学+背景的应届毕业生</p>
                  <p className="description">
                    Psychology Student | AI Explorer
                    <br />
                    Job Seeker by day, Vibe Coder by night. [ 🧠 + 🤖 ]
                    <br />
                    A PASSIONATE THINKER !!!
                  </p>
                  <div className="profile-buttons">
                    <button className="btn-primary" onClick={() => openModal('portfolio')}>了解更多</button>
                    <button className="btn-secondary" onClick={() => openModal('resume')}>查看简历</button>
                  </div>
                </div>
                <div className="avatar">
                  <div className="avatar-frame">
                    <img src="/avatar.jpg" alt="个人头像" />
                  </div>
                </div>
              </div>

              <div className="education-simple">
                <h2>教育背景</h2>
                <div className="education-content">
                  <p><strong>郑州大学</strong> | 应用心理学专业 | 本科</p>
                  <p>2022.09-2026.06</p>
                  <p>GPA 3.50/4.0     综合成绩排名 8%</p>
                  <p>主修课程：普通心理学、社会心理学、心理与教育统计学、心理测量学、SPSS应用、R语言数据分析</p>
                  <p>个人荣誉：郑州大学优秀学生奖学金一等奖、郑州大学优秀团员、郑州大学三好学生等</p>
                </div>
              </div>

              <div className="skills">
                <h2>专业技能</h2>
                <div className="skill-cloud">
                  <span className="skill-tag">Excel等办公软件</span>
                  <span className="skill-tag">SPSS数据分析</span>
                  <span className="skill-tag">R数据分析</span>
                  <span className="skill-tag">X-mind可视化呈现</span>
                  <span className="skill-tag">秀米排版设计</span>
                  <span className="skill-tag">大学英语六级</span>
                  <span className="skill-tag">问卷调研</span>
                  <span className="skill-tag">访谈调研</span>
                  <span className="skill-tag">能力加载中ing</span>
                </div>
              </div>
            </div>
          </div>
        )
      case 'projects':
        return (
          <div className="page projects-page">
            <div className="container">
              <h2>实习与项目经历</h2>
              <div className="vertical-timeline">
                <div className={`vt-item ${isExpanded(0) ? 'expanded' : ''}`} onClick={() => handleItemClick(0)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">2024.06~2024.09</span>
                    <h3>埃摩森网络科技公司——实习管培生</h3>
                    <p>• 画像沟通与构建：与需求方沟通确定目标定位，将模糊的岗位描述转化为可量化的候选人画像，设计“教育背景+职业经历+技能匹配+求职动机+个性化需求”五维量化打分模型，实现抽象需求到精确画像的落地。</p>
                    <p>• 分层洞察与转化：基于画像精准过滤60%非目标人群，针对候选人的不同意向程度制定差异化沟通方案和触达节奏，实现精准分层次运营，成功输出90+份推荐报告，推动负责岗位的面试转化率从20%提升至30%。</p>
                    <p>• 全流程项目跟进：实现需求分析、候选人寻访、面试协调、反馈收集与入职跟进的完整闭环，4%的推荐人选顺利交付。</p>
                    <p>• BD 与客户维护：基于BD需求寻访追踪7位存量合作伙伴，跟进履约意向与业务变动，确保需求交付的持续性。</p>
                  </div>
                </div>
                <div className={`vt-item highlight ${isExpanded(1) ? 'expanded' : ''}`} onClick={() => handleItemClick(1)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">2026.01~至今</span>
                    <h3>AI元认知辅助插件——Focus Flow</h3>
                    <p>• 需求洞察：基于调研结果，锁定“对话跑题、回溯困难、复盘低效”三大痛点，撰写PRD明确三大功能矩阵。</p>
                    <p>• 产品设计：设计“每10轮目标确认、时间轴回溯、认知轨迹报告”等功能，实现防偏→回溯→复盘的功能闭环。</p>
                    <p>• 技术交付：通过Vibe Coding独立完成插件开发，实现从概念模型到功能实体的闭环，持续优化多平台适配。</p>
                  </div>
                </div>
                <div className={`vt-item ${isExpanded(2) ? 'expanded' : ''}`} onClick={() => handleItemClick(2)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">2024.09 - 2024.12</span>
                    <h3>挑战杯创业竞赛——雏鹰驿站-社区智慧托育中心守护幼儿成长</h3>
                    <p>• 调研分析：主导托育机构实地走访，通过SPSS定量分析180+有效问卷数据，深度挖掘客户痛点与付费逻辑。</p>
                    <p>• 产品设计：将数据洞察转化为产品功能与业务模式，输出万余字商业计划书，智慧化管理模块被合作机构采纳。</p>
                    <p>• 汇报路演：担任终审答辩人，面向专家评审高效传递项目价值与竞争力，最终斩获校赛银奖。</p>
                  </div>
                </div>
                <div className={`vt-item ${isExpanded(3) ? 'expanded' : ''}`} onClick={() => handleItemClick(3)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">2024.04 - 2024.05</span>
                    <h3>青少年心理健康课题组科研助理</h3>
                    <p>• 文献整理：查阅"AI+心理"主题的文献资料80余篇，并以可视化的方式在组会上汇报文献近10篇。</p>
                    <p>• 问卷发收：通过线上与线下相结合的方式，高效推进问卷发放工作，积极组织现场集中作答，提高问卷回收率。</p>
                    <p>• 数据分析：利用多元回归分析、U型关系检验和调节效应检验等方法验证父母参与和学生学业成绩的U型关系。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case 'self':
        return (
          <div className="page self-page">
            <div className="container">
              <h2>more about me</h2>
              <div className="vertical-timeline">
                <div className={`vt-item ${isExpanded(4) ? 'expanded' : ''}`} onClick={() => handleItemClick(4)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">兴趣爱好</span>
                    <h3>文具重度爱好者</h3>
                    <p>• 笔类收藏家：钢笔~中性笔~圆珠笔~</p>
                    <p>• 五年日记坚持中，接受纸本安利~</p>
                    <p>• 墨水调色大师的受害者是一次性滴管</p>
                  </div>
                </div>
                <div className={`vt-item ${isExpanded(5) ? 'expanded' : ''}`} onClick={() => handleItemClick(5)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">生活方式</span>
                    <h3>一起探索美食地图（2500张纯享相册）</h3>
                    <p>• 橙C，拿铁，巧克力…</p>
                    <p>• 酸奶，蓝莓，柚子…</p>
                    <p>• 椰子鸡，提拉米苏，奶黄包…</p>
                  </div>
                </div>
                <div className={`vt-item ${isExpanded(6) ? 'expanded' : ''}`} onClick={() => handleItemClick(6)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">探索世界</span>
                    <h3>摄影初学小白</h3>
                    <p>• 霞彩映天边，浓淡总相宜</p>
                    <p>• 旺仔成长记：全世界可爱的潦草小狗</p>
                    <p>• 足迹向前，刻印下每一个IP地</p>
                  </div>
                </div>
                <div className={`vt-item ${isExpanded(7) ? 'expanded' : ''}`} onClick={() => handleItemClick(7)}>
                  <div className="vt-tooltip">点击查看详细内容 ✨</div>
                  <div className="vt-node"></div>
                  <div className="vt-content">
                    <span className="vt-date">社会责任</span>
                    <h3>雏鹰志愿队</h3>
                    <p>• 参与机制设计：策划主题外展，设计“主题讲解+互动游戏+知识问答”三级参与机制，单场活动覆盖500+在校生。</p>
                    <p>• 资源拓展与运营：通过私域置换、应用推广引流等方式筹措活动经费，实现预算外活动资金 100% 覆盖。</p>
                    <p>• 外部对接与执行：对接郑州科技馆需求并招募、培训校内志愿者，执行现场带队及突发冲突引导，保障场馆运营有序。</p>
                    <p>• 长程陪伴：参与"蓝信封"乡村儿童成长支持项目，通过每月书信往返为结对学生提供情感共情与心理疏导。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="app">
      <nav className="top-nav">
        <ul>
          <li>
            <button 
              onClick={() => setCurrentPage('home')} 
              className={currentPage === 'home' ? 'active' : ''}
            >
              首页
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage('projects')} 
              className={currentPage === 'projects' ? 'active' : ''}
            >
              实习与项目经历
            </button>
          </li>
          <li>
            <button 
              onClick={() => setCurrentPage('self')} 
              className={currentPage === 'self' ? 'active' : ''}
            >
              more about me
            </button>
          </li>
        </ul>
      </nav>
      {renderPage()}
      
      {/* 作品集弹窗 */}
      <Modal isOpen={showPortfolio} onClose={closeModal}>
        <div className="modal-image-container">
          <h3>作品集</h3>
          <div className="portfolio-grid">
            <div className="portfolio-item">
              <img src="/portfolio/Flow Focus功能图.jpg" alt="Flow Focus功能图" />
              <p>Flow Focus功能图</p>
            </div>
            <div className="portfolio-item">
              <img src="/portfolio/Flow Focus交互逻辑图.jpg" alt="Flow Focus交互逻辑图" />
              <p>Flow Focus交互逻辑图</p>
            </div>
            <div className="portfolio-item">
              <img src="/portfolio/雏鹰驿站—调研纪实.jpg" alt="雏鹰驿站—调研纪实" />
              <p>雏鹰驿站—调研纪实</p>
            </div>
          </div>
        </div>
      </Modal>
      
      {/* 简历弹窗 */}
      <Modal isOpen={showResume} onClose={closeModal}>
        <div className="modal-image-container resume-modal">
          <img src="/New Resume.png" alt="简历" className="resume-image" />
        </div>
      </Modal>
    </div>
  )
}

export default App
