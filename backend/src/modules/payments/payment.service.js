
import crypto from 'crypto'
import razorpay from './razorpay.js'
import Payment from './payment.model.js'

import Tutor from '../tutors/tutor.model.js'
import {env} from '../../app/config/env.js'

const FASTCOIN_PACKAGES ={
    starter:{
        packageName:"100 Coins Pack",
        coins:100,
        amount:99
    },
    growth:{
        packageName:"500 Coins Pack",
        coins:500,
        amount:399
    },
    popular:{
        packageName:"1000 Coins Pack",
        coins:1000,
        amount:699,
    },
    pro:{
        packageName: "2500 Coins Pack",
        coins: 2500,
        amount: 1499,
    }
}


export const createFastCoinOrderService=async(userId,packageId)=>{

    const tutor = await Tutor.findOne({userId});

    if(!tutor){
        throw new Error("Tutor not found")
    }
    const selectedPackage = FASTCOIN_PACKAGES[packageId]

    if(!selectedPackage){
        throw new Error("Invalid FastCoin package")
    }

    const order = await razorpay.orders.create({
        amount:selectedPackage.amount*100,
        currency:"INR",
        receipt:`fc_${tutor._id}_${Date.now()}`,
        notes:{
            tutorId:tutor._id.toString(),
            packageId,
            coins: selectedPackage.coins.toString()
        }
    });

    const payment =await Payment.create({
        tutorId:tutor._id,
        packageId,
        packageName:selectedPackage.packageName,
        coins:selectedPackage.coins,
        amount: selectedPackage.amount,
        currency:"INR",
        orderId:order.id,
        status:"created"
    })
return {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    packageId,
    packageName: selectedPackage.packageName,
    coins: selectedPackage.coins,
    paymentId: payment._id,
  };


}