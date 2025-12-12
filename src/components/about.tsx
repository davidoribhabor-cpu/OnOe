export function About() {
  return (
    <section id="about" className="py-20 bg-zinc-50 dark:bg-zinc-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden shadow-xl aspect-video">
                <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/b/bb/Downtown_Calgary_2020-4.jpg"
                    alt="Downtown Calgary skyline"
                    className="object-cover w-full h-full"
                />
            </div>
            <div className="order-1 lg:order-2 flex flex-col gap-6">
                <h2 className="text-3xl md:text-4xl font-bold">Local Experts, Community Focused</h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                    <p>
                        OnO Electric is proud to call Calgary home. We understand the unique challenges and opportunities of the Alberta climate—from our sunny summers to our snowy winters.
                    </p>
                    <p>
                        Our mission is to help our neighbors reduce their carbon footprint and achieve energy independence. We navigate the complex landscape of local regulations and incentives so you don't have to.
                    </p>
                    <p>
                        Fully licensed and insured, we adhere strictly to the Alberta Electrical Code and city bylaws, ensuring your investment is safe, compliant, and built to last.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}