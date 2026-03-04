import styles from './loading.module.scss'

export function LoadingPost() {
    return (
        <div className={styles.loading}>
            <h1>Carregand página...</h1>
        </div>
    )
}