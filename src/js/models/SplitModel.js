export class SplitModel {
    constructor(databaseHandler) {
        this.databaseHandler = databaseHandler
    }

    async saveSplit(split) {
        const name = split.name.trim()
        const person = split.person.trim()
        const amount = Number(split.amount)

        if (!name || !person || !Number.isFinite(amount) || amount <= 0) {
            throw new Error('Enter a name, a person, and an amount greater than zero')
        }

        const splitToSave = {
            name,
            person,
            amount,
            createdAt: new Date()
        }

        const id = await this.databaseHandler.addSplit(splitToSave)

        return { ...splitToSave, id }
    }
}