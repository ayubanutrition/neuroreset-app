import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { CravingLog } from "../../components/domain/CravingLog";
import { SignalCheck } from "../../components/domain/SignalCheck";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { MultiSelectChip } from "../../components/ui/MultiSelectChip";
import type { CravingTrigger, Severity } from "../../types";
import { cravingTriggerOptions } from "../../types";
import i18n from "../../i18n";
import { useAppStore } from "../../stores/appStore";
import { getLocalDateKey } from "../../utils/date";

export function TrackScreen() {
  const { t } = useTranslation(["common", "track"]);
  const [searchParams, setSearchParams] = useSearchParams();
  const todayKey = getLocalDateKey();
  const checkIns = useAppStore((state) => state.checkIns);
  const cravings = useAppStore((state) => state.cravings);
  const submitCheckIn = useAppStore((state) => state.submitCheckIn);
  const addCraving = useAppStore((state) => state.addCraving);
  const todaysCheckIn = checkIns.find((entry) => entry.dateKey === todayKey);

  const [mood, setMood] = useState(todaysCheckIn?.mood ?? 6);
  const [energy, setEnergy] = useState(todaysCheckIn?.energy ?? 6);
  const [focus, setFocus] = useState(todaysCheckIn?.focus ?? 6);
  const [anxiety, setAnxiety] = useState<Severity>(todaysCheckIn?.anxiety ?? 1);
  const [modalOpen, setModalOpen] = useState(searchParams.get("compose") === "craving");
  const [intensity, setIntensity] = useState(5);
  const [trigger, setTrigger] = useState<CravingTrigger>("stress");

  useEffect(() => {
    if (todaysCheckIn) {
      setMood(todaysCheckIn.mood);
      setEnergy(todaysCheckIn.energy);
      setFocus(todaysCheckIn.focus);
      setAnxiety(todaysCheckIn.anxiety);
    }
  }, [todaysCheckIn]);

  useEffect(() => {
    if (searchParams.get("compose") === "craving") {
      setModalOpen(true);
    }
  }, [searchParams]);

  const triggerLabels = useMemo(
    () =>
      Object.fromEntries(
        cravingTriggerOptions.map((item) => [item, t(`track:triggers.${item}`)])
      ) as Record<string, string>,
    [t]
  );

  const todaysCravings = cravings
    .filter((entry) => entry.dateKey === todayKey)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  const locale = i18n.resolvedLanguage === "de" ? "de-DE" : "en-US";

  return (
    <div className="relative px-5 pb-6 pt-[52px]">
      <h1 className="mb-6 font-display text-[22px] font-extrabold tracking-[0.04em] text-nr-text">
        {t("track:title")}
      </h1>

      <div className="nr-label mb-3">{t("track:signalTitle")}</div>
      <SignalCheck
        mood={mood}
        energy={energy}
        focus={focus}
        anxiety={anxiety}
        onMoodChange={setMood}
        onEnergyChange={setEnergy}
        onFocusChange={setFocus}
        onAnxietyChange={setAnxiety}
        moodLabel={t("track:metrics.mood")}
        energyLabel={t("track:metrics.energy")}
        focusLabel={t("track:metrics.focus")}
        anxietyLabel={t("track:metrics.anxiety")}
        savedCopy={t("track:signalSaved")}
        submitCopy={t("track:submitSignal")}
        hasSubmittedToday={Boolean(todaysCheckIn)}
        onSubmit={() => submitCheckIn({ mood, energy, focus, anxiety })}
        crisisTitle={t("track:crisis.title")}
        crisisBody={t("track:crisis.body")}
        crisisLinkLabel={t("track:crisis.link")}
      />

      <div className="mt-5">
        <CravingLog
          title={t("track:cravingTitle")}
          quote={t("track:quote")}
          addCopy={t("dashboard:logCraving")}
          emptyCopy={t("track:noSignals")}
          intensityLabel={t("track:intensity")}
          triggerLabel={t("track:trigger")}
          entries={todaysCravings}
          locale={locale}
          triggerLabels={triggerLabels}
          onOpen={() => setModalOpen(true)}
        />
      </div>

      <Modal
        open={modalOpen}
        title={t("track:cravingTitle")}
        onClose={() => {
          setModalOpen(false);
          setSearchParams({});
        }}
      >
        <div className="space-y-5">
          <div className="rounded-module border border-nr-border bg-nr-surface-2 px-4 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-[12px] font-bold tracking-[0.03em] text-nr-text">
                {t("track:intensity")}
              </span>
              <span className="font-mono text-[12px] font-bold text-nr-blue">{intensity}</span>
            </div>
            <input
              className="nr-range"
              type="range"
              min={1}
              max={10}
              step={1}
              value={intensity}
              onChange={(event) => setIntensity(Number(event.target.value))}
            />
          </div>

          <div>
            <div className="nr-label mb-3">{t("track:trigger")}</div>
            <div className="flex flex-wrap gap-2">
              {cravingTriggerOptions.map((option) => (
                <MultiSelectChip
                  key={option}
                  label={t(`track:triggers.${option}`)}
                  active={trigger === option}
                  onClick={() => setTrigger(option)}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => {
                addCraving({ intensity, trigger });
                setModalOpen(false);
                setSearchParams({});
              }}
            >
              {t("track:recordSignal")}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setModalOpen(false);
                setSearchParams({});
              }}
            >
              {t("common:cancel")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

