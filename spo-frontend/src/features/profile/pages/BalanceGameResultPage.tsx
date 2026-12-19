import { useState } from "react";
import type { UserTasteProfileResponse } from "../../../types/profile";
import { addTasteProfile } from "../api/UserTasteProfileApi";
import { getErrorMessage } from "../../../shared/api/errorMessage";
import { useAnswerStore } from "../config/answerStore";
import { QnA } from "../config/balanceGameQnA";
import styles from "../components/BalanceGameResultPage.module.css";
import { Link } from 'react-router-dom'
import TrackInfoModal from '../../../shared/components/TrackInfoModal/TrackInfoModal'
import TrackRow from '../../../shared/components/TrackRow/TrackRow'
import rowStyles from '../../../shared/components/TrackRow/TrackRow.module.css'
import ui from '../../../shared/styles/ui.module.css'
import Logo from '../../../widgets/Logo/Logo'

export default function BalanceGameResultPage() {
  const [result, setResult] = useState<UserTasteProfileResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const summaryLines =
    result?.profileSummary
      ?.split(/(?<=[.!?।。！？])\s+/)
      .filter((line) => line.trim().length > 0) ?? [];
  const handleSubmit = async () => {
    try {
      if (isLoading) return;
      setIsLoading(true);
      setErrorMessage("");
      const payloadAnswers = useAnswerStore
        .getState()
        .answers.filter((a): a is NonNullable<typeof a> => a !== null);
      if (payloadAnswers.length !== QnA.length) {
        setErrorMessage("모든 질문에 답한 뒤 다시 시도해주세요.");
        return;
      }
      const response = await addTasteProfile({ answers: payloadAnswers });
      setResult(response);
    } catch (error) {
      console.error("Failed to submit taste profile:", error);
      setErrorMessage(
        getErrorMessage(
          error,
          "결과를 만들지 못했어요. 잠시 후 다시 시도해주세요.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!result) {
    return (
      <main className={styles.page}>
        <Logo />
        <h1 className={styles.title}>
          {isLoading ? '취향을 정리하고 있어요' : '답변이 모두 준비됐어요'}
        </h1>
        <p className={styles.oneLiner}>
          고른 답을 바탕으로 음악 취향과 어울리는 곡을 알려드려요.
        </p>
        {errorMessage && <p className={ui.errorText}>{errorMessage}</p>}
        <div className={styles.actions}>
          <button
            type="button"
            className={ui.btnPrimary}
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? '잠시만 기다려 주세요' : '결과 보기'}
          </button>
          <Link to="/" className={ui.btnGhost}>
            나중에 하기
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      <Logo />
      <p className={styles.kicker}>나의 음악 취향은</p>
      <h1 className={styles.title}>{result.profileTypeName}</h1>
      <p className={styles.oneLiner}>{result.profileOneLiner}</p>

      <div className={styles.summary}>
        {summaryLines.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>

      <h2 className={ui.sectionTitle}>이런 곡은 어떠세요?</h2>
      <ul className={`${rowStyles.list} ${styles.tracks}`}>
        {result.tracks.map((track) => (
          <TrackRow key={track.trackId} track={track} />
        ))}
      </ul>

      <Link to="/" className={ui.btnPrimary}>
        노래모아 시작하기
      </Link>
      <TrackInfoModal />
    </main>
  )
}
