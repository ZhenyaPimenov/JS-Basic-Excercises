function timeToWalk(steps, footprintLength, speedKmH) {
    const distanceMeters = steps * footprintLength;
    const speedMetersPerSecond = speedKmH / 3.6;

    const walkingTimeSeconds = distanceMeters / speedMetersPerSecond;
    const breaksSeconds = Math.floor(distanceMeters / 500) * 60;
    const totalSeconds = Math.round(walkingTimeSeconds + breaksSeconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const result =
        String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');

    console.log(result);
}
