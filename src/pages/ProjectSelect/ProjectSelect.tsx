import { useNavigate } from 'react-router-dom'
import styles from './ProjectSelect.module.css'

const projects = [
  {
    id: 'grade1',
    title: '一年级知识乐园',
    subtitle: '小学一年级语文·数学',
    desc: '拼音识字·数字排队·比大小·喂小动物，快乐启蒙第一步',
    icon: '🐣',
    color: '#FF6B9D',
    bgGradient: 'linear-gradient(135deg, #FF6B9D 0%, #ff8fab 100%)',
  },
  {
    id: 'grade2',
    title: '二年级知识乐园',
    subtitle: '小学二年级语文·数学',
    desc: '认字听写、古诗填空、乘法捕鱼、加减法泡泡，快乐学习每一天',
    icon: '🎈',
    color: '#FF8C42',
    bgGradient: 'linear-gradient(135deg, #FF8C42 0%, #e67a32 100%)',
  },
  {
    id: 'grade4',
    title: '四年级运算律大冒险',
    subtitle: '小学四年级数学',
    desc: '加法交换律、结合律、乘法分配律等五大运算律，让计算变得更简单',
    icon: '🧮',
    color: '#4A90D9',
    bgGradient: 'linear-gradient(135deg, #4A90D9 0%, #357abd 100%)',
  },
]

export default function ProjectSelect() {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.mainTitle}>📚 快乐学习站</h1>
        <p className={styles.mainSubtitle}>选择你的学习项目，开始探索知识的乐趣！</p>
      </header>

      <section className={styles.cards}>
        {projects.map((p) => (
          <button
            key={p.id}
            className={styles.card}
            style={{ borderColor: p.color }}
            onClick={() => navigate(`/${p.id}`)}
          >
            <div
              className={styles.iconWrap}
              style={{ background: p.bgGradient }}
            >
              <span className={styles.icon}>{p.icon}</span>
            </div>
            <div className={styles.content}>
              <div className={styles.subtitle}>{p.subtitle}</div>
              <h2 className={styles.title}>{p.title}</h2>
              <p className={styles.desc}>{p.desc}</p>
              <span className={styles.arrow} style={{ color: p.color }}>
                立即进入 →
              </span>
            </div>
          </button>
        ))}
      </section>

      <footer className={styles.footer}>
        适合小学一年级至四年级学生 · 无需注册 · 离线可用
      </footer>
    </div>
  )
}
