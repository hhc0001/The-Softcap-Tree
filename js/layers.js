addLayer("P", {
    name: "声望",
    symbol: "P",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#CCFCCF",
    requires: new Decimal(1),
    resource: "声望点数",
    baseResource: "点数",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        return mult
    },
    gainExp() {
        let exp = new Decimal(1)
        if(hasUpgrade(this.layer, 22)) exp = exp.times(upgradeEffect(this.layer, 22))
        return exp
    },
    row: 0,
    hotkeys: [
        {key: "p", description: "P：重置获得声望点数", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    upgrades: {
        11: {
            title: "PU11",
            description: "点数获取 *2",
            cost: new Decimal(1),
            effect() {
                return 2
            },
            effectDisplay() {return format(upgradeEffect(this.layer, this.id)) + "x"}
        },
        12: {
            title: "PU12",
            description: "p 加成 p 的获取",
            cost: new Decimal(3),
            unlocked() {
                return hasUpgrade(this.layer, 11)
            },
            effect() {
                let mult = player.points.add(2).log(2)
                if(mult.gte(PU12SC1())) mult = PU12SC1Effect(mult)
                return mult
            },
            effectDisplay() {return format(upgradeEffect(this.layer, this.id)) + "x"}
        },
        13: {
            title: "PU13",
            description: "PSC1 的开始基于声望点数延后",
            cost: new Decimal(10),
            unlocked() {
                return hasUpgrade(this.layer, 12)
            },
            effect() {
                let mult = player[this.layer].points.add(1).pow(0.75)
                if(mult.gte(PU13SC1())) mult = PU13SC1Effect(mult)
                return mult
            },
            effectDisplay() {return format(upgradeEffect(this.layer, this.id)) + "x"}
        },
        21: {
            title: "PU21",
            description: "P 加成 p 的获取",
            cost: new Decimal(20),
            unlocked() {
                return hasUpgrade(this.layer, 13)
            },
            effect() {
                let mult = player[this.layer].points.add(10).log10().pow(2)
                return mult
            },
            effectDisplay() {return format(upgradeEffect(this.layer, this.id)) + "x"}
        },
        22: {
            title: "PU22",
            description: "P 的获取变为原来的 1.5 次方",
            cost: new Decimal(50),
            unlocked() {
                return hasUpgrade(this.layer, 21)
            },
            effect() {
                let exp = 1.5
                return exp
            },
            effectDisplay() {return "^" + format(upgradeEffect(this.layer, this.id))}
        },
        23: {
            title: "PU23",
            description: "解锁一个新的层级",
            cost: new Decimal(100),
            unlocked() {
                return hasUpgrade(this.layer, 22)
            }
        },
    },
    layerShown(){return true}
})

addLayer("TN", {
    name: "张力",
    symbol: "TN",
    position: 1,
    startData() {return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#FFFFFF",
    requires: new Decimal(25),
    resource: "张力",
    baseResource: "点数",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.1,
    gainMult() {
        let mult = new Decimal("1")
        return mult
    },
    gainExp() {
        let exp = new Decimal("1")
        return exp
    },
    row: 0,
    hotkeys: [
        {key: "t", description: "T：重置获得张力", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return hasUpgrade('P', 23) || player["TN"].points.gte(1)},
    branches: ['P'],
})