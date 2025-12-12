export const DEPOSIT = 'deposit'
export const WITHDRAW = 'withdraw'

export const deposit = sum => ({
    type: DEPOSIT,
    payload: sum
})

export const withdraw = sum => ({
    type: WITHDRAW,
    payload: sum
})