import mongoose from 'mongoose';
import { INotification } from '../interface/interface';

const notificationSchema = new mongoose.Schema<INotification>({

    recipient_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    sender_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['follow', 'unfollow', 'like', 'comment'],
        required: true
    },
    target_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    is_read: {
        type: Boolean,
        default: false
    }

}, { timestamps: { createdAt: true } });


export const Notification = mongoose.model('Notification', notificationSchema);