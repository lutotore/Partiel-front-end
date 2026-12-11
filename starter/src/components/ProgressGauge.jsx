export default function ProgressGauge({percent, label}) {

    return (
        <div className="jauge">
            <label htmlFor="jauge">{label}</label>
            <progress id="jauge" value={percent} max="100">{percent}%</progress>
            <p>{percent} %</p>
        </div>
    );
}
