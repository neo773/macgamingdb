const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

type SplitCountdownParams = {
  secondsRemaining: number;
};

const padToTwoDigits = (value: number) => String(value).padStart(2, '0');

export const splitCountdown = ({ secondsRemaining }: SplitCountdownParams) => ({
  hours: padToTwoDigits(Math.floor(secondsRemaining / SECONDS_PER_HOUR)),
  minutes: padToTwoDigits(
    Math.floor((secondsRemaining % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE),
  ),
  seconds: padToTwoDigits(secondsRemaining % SECONDS_PER_MINUTE),
});
