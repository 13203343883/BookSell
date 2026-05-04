<template>
    <div class="order-item">
        <div class="item-summary" @click="showDetails = true">
            <h3>{{ item.bookTitle }}</h3>
            <p>Quantity: {{ item.quantity }}</p>
            <p>Price: ${{ item.price }}</p>
        </div>
        
        <!-- Modal for details -->
        <div v-if="showDetails" class="modal-overlay" @click="showDetails = false">
            <div class="modal-content" @click.stop>
                <h2>Order Item Details</h2>
                <p><strong>Book Title:</strong> {{ item.bookTitle }}</p>
                <p><strong>Author:</strong> {{ item.author }}</p>
                <p><strong>Quantity:</strong> {{ item.quantity }}</p>
                <p><strong>Price:</strong> ${{ item.price }}</p>
                <p><strong>Description:</strong> {{ item.description }}</p>
                <button @click="showDetails = false">Close</button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'OrderItem',
    props: {
        item: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            showDetails: false
        }
    }
}
</script>

<style scoped>
.order-item {
    border: 1px solid #ccc;
    padding: 10px;
    margin: 10px 0;
    cursor: pointer;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-content {
    background: white;
    padding: 20px;
    border-radius: 5px;
    max-width: 500px;
    width: 90%;
}
</style>