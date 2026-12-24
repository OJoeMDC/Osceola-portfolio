export default function FocusCard({ projects, categories }) {


    return (
        <section className="focus-card">
            <h2>Building Full-Stack Confidence</h2>
            <p className="eyebrow">Current Focus</p>
            <div className="category-list">
                        {categories.map(category => {
                            const count = projects.filter(project => project.type?.includes(category)).length;

                            return (
                                <div className="category-item" key={category}>
                                    <span>{category}</span>
                                    <span>{count} {count === 1 ? "project" : "projects"}</span>
                                </div>
                            )
                        })}
                <div className="category-item experience">
                    <span>Experience</span>
                    <span>5 Years</span>
                </div>
            </div>
        </section>
    )
}