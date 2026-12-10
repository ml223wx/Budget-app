import {ExpenseGroup} from '../../node_modules/split-ledger/src/ExpenseGroup.js'

export class SplitWrapper {

    constructor(name) {
        console.log('This is a test string, name: ', name)
        const expenseGroup = new ExpenseGroup(name)
        console.log(expenseGroup)
    }

    
}