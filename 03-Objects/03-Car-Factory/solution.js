function carFactory(order) {
    const engines = [
        { power: 90, volume: 1800 },
        { power: 120, volume: 2400 },
        { power: 200, volume: 3500 }
    ];

    const engine = engines.find(currentEngine => currentEngine.power >= order.power);

    let wheelSize = order.wheelsize;

    if (wheelSize % 2 === 0) {
        wheelSize--;
    }

    return {
        model: order.model,
        engine: engine,
        carriage: {
            type: order.carriage,
            color: order.color
        },
        wheels: [wheelSize, wheelSize, wheelSize, wheelSize]
    };
}
