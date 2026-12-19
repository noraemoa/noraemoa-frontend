import { useAnswerStore } from "../features/profile/config/answerStore";
import {
  QnA,
  type BalanceGameConfig,
} from "../features/profile/config/balanceGameQnA";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import styles from "../features/profile/components/BalanceGamePage.module.css";
import ui from '../shared/styles/ui.module.css'
import Logo from '../widgets/Logo/Logo'

export default function BalanceGamePage() {
  const { id } = useParams();
  const pageId = Number(id);
  const navigate = useNavigate();

  const answers = useAnswerStore((state) => state.answers);
  const setAnswer = useAnswerStore((state) => state.setAnswer);

  const questionIndex = pageId - 1;
  const balanceQuestion: BalanceGameConfig | null =
    Number.isInteger(pageId) && pageId > 0 && pageId <= QnA.length
      ? QnA[questionIndex]
      : null;

  useEffect(() => {
    if (!Number.isInteger(pageId) || pageId <= 0 || pageId > QnA.length) {
      navigate("/");
    }
  }, [pageId, navigate]);

  if (balanceQuestion == null) {
    return null;
  }
  const currentAnswer = answers[questionIndex];
  const isLastPage = pageId === QnA.length;
  const isCurrentAnswered = currentAnswer !== null;
  const progressPercent = Math.round((pageId / QnA.length) * 100);

  const handleBack = () => {
    if (pageId > 1) {
      navigate(`/me/taste-profile/${pageId - 1}`);
      return;
    }
    navigate("/me/taste-profile/1");
  };
  const handleNext = () => {
    if (!currentAnswer) return;

    if (isLastPage) {
      navigate("/me/taste-profile/result");
      return;
    }

    navigate(`/me/taste-profile/${pageId + 1}`);
  };
  const handleSelect = (choiceText: string, choiceKey: string) => {
    setAnswer(questionIndex, {
      questionText: balanceQuestion.question,
      choiceText,
      choiceKey,
    });
    if (!isLastPage) {
      navigate(`/me/taste-profile/${pageId + 1}`);
    }
    if (isLastPage && isCurrentAnswered) {
      navigate(`/me/taste-profile/result`);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.top}>
        <Logo />
        <span className={styles.count}>
          {pageId} / {QnA.length}
        </span>
      </div>
      <div
        className={styles.progress}
        role="progressbar"
        aria-label="진행도"
        aria-valuenow={pageId}
        aria-valuemin={1}
        aria-valuemax={QnA.length}
      >
        <div style={{ width: `${progressPercent}%` }} />
      </div>

      <h1 className={styles.question}>{balanceQuestion.question}</h1>
      <p className={styles.hint}>정답은 없어요. 더 끌리는 쪽을 골라보세요.</p>

      <div className={styles.choices}>
        {[balanceQuestion.choice_1, balanceQuestion.choice_2].map((choice) => {
          const isActive = currentAnswer?.choiceKey === choice.choiceKey
          return (
            <button
              key={choice.choiceKey}
              type="button"
              aria-pressed={isActive}
              className={`${styles.choice} ${isActive ? styles.choiceActive : ''}`}
              onClick={() => handleSelect(choice.choiceText, choice.choiceKey)}
            >
              {choice.choiceText}
            </button>
          )
        })}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={ui.btnGhost}
          onClick={handleBack}
          disabled={pageId === 1}
        >
          이전
        </button>
        <button
          type="button"
          className={ui.btnPrimary}
          onClick={handleNext}
          disabled={!currentAnswer}
        >
          {isLastPage ? '결과 보러 가기' : '다음'}
        </button>
      </div>
    </main>
  )
}
